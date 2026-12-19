// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const angelfish: Guide = {
    id: 'angelfish',
    name: {
        en: 'Angelfish',
        he: 'דג מלאך',
    },
    description: {
        en: 'A striking fish that starts from the triangle base.',
        he: 'דג מרשים שמתחיל מבסיס המשולש.',
    },
    coverAlt: {
        en: 'A folded paper fish shaped like a triangle, with a forked tail and one eye.',
        he: 'דג מנייר מקופל בצורת משולש, עם זנב מפוצל ועין אחת.',
    },
    level: 1,
    sheets: 1,
    minutes: 6,
    tape: 'stripes',
    paperColor: '#3E9BBF',
    flapColor: '#2F83A6',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן', 'ציוד_עט'],
    cover: {
        scale: 175,
        origin: [283, 150],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [-0.946, 0.326],
                    [0, 0],
                    [-0.707, -0.163],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [-0.946, -0.326],
                    [-0.707, 0.163],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.707, -0.707],
                    [-0.707, 0.707],
                    [0, 0],
                ],
                face: 'front',
            },
            { kind: 'eye', at: [-0.27, 0.05] },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Make the waterbomb base. Turn it so the closed point faces left.',
                he: 'הכינו בסיס פצצת מים. סובבו אותו כך שהקצה הסגור יפנה שמאלה.',
            },
            tip: {
                en: 'two loose corners on the right',
                he: 'הפינות החופשיות מימין',
            },
            baseId: 'waterbomb-base',
            diagram: {
                scale: 175,
                origin: [138, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.707, -0.707],
                            [0, 0],
                            [0.707, 0.707],
                        ],
                        face: 'front',
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the top flap down past the middle, the front layer only.',
                he: 'קפלו את הדש העליון כלפי מטה, מעבר לאמצע. רק את השכבה הקדמית.',
            },
            tip: {
                en: 'half of the tail',
                he: 'חצי מהזנב',
            },
            diagram: {
                scale: 175,
                origin: [123, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.707, -0.707],
                            [0, 0],
                            [0.707, 0.707],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [-0.049, -0.011],
                        to: [0.756, 0.174],
                    },
                    {
                        kind: 'arrow',
                        from: [0.665, 0.632],
                        to: [0.874, -0.277],
                        bend: 0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the bottom flap up over it in the same way.',
                he: 'קפלו את הדש התחתון כלפי מעלה, מעליו, באותו אופן.',
            },
            tip: {
                en: 'the other half',
                he: 'והחצי השני',
            },
            diagram: {
                scale: 175,
                origin: [122, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.707, -0.707],
                            [0.707, 0.707],
                            [0, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.707, 0.707],
                            [0.707, 0],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.707, -0.707],
                            [0, 0],
                            [0.707, 0.163],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.707, 0.163],
                            [0.946, -0.326],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [-0.049, 0.011],
                        to: [0.756, -0.174],
                    },
                    {
                        kind: 'arrow',
                        from: [0.665, -0.632],
                        to: [0.874, 0.277],
                        bend: -0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn the fish over and draw an eye.',
                he: 'הפכו את הדג וציירו עין.',
            },
            tip: {
                en: 'swim!',
                he: 'לשחות!',
            },
            diagram: {
                scale: 175,
                origin: [283, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.946, 0.326],
                            [0, 0],
                            [-0.707, -0.163],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.946, -0.326],
                            [-0.707, 0.163],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.707, -0.707],
                            [-0.707, 0.707],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    { kind: 'eye', at: [-0.27, 0.05] },
                ],
            },
        },
    ],
};
