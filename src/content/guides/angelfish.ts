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
    paperColor: '#81B5CA',
    flapColor: '#60A5C2',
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
                en: 'Place the paper colored side down. Fold it corner to corner both ways, and open it each time.',
                he: 'הניחו את הנייר כשהצד הצבעוני למטה. קפלו אותו מפינה לפינה בשני הכיוונים, ופתחו בכל פעם.',
            },
            tip: {
                en: 'an X of creases',
                he: 'קווים בצורת איקס',
            },
            baseId: 'waterbomb-base',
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
                en: 'Turn the paper over. Fold it in half sideways, then open it again.',
                he: 'הפכו את הנייר. קפלו אותו לחצי מצד לצד ופתחו שוב.',
            },
            tip: {
                en: 'colored side up now',
                he: 'עכשיו הצד הצבעוני למעלה',
            },
            baseId: 'waterbomb-base',
            diagram: {
                scale: 163,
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
                    { kind: 'valley', from: [0, -0.757], to: [0, 0.757] },
                    {
                        kind: 'arrow',
                        from: [-0.58, -0.1],
                        to: [0.58, -0.1],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn it back over. Push the top and bottom edges in at the middle, and start bringing the left edge over.',
                he: 'הפכו בחזרה. דחפו פנימה את אמצע הקצה העליון ואת אמצע הקצה התחתון, והתחילו להביא את הקצה השמאלי ימינה.',
            },
            tip: {
                en: 'it wants to fold itself',
                he: 'הוא כמעט מתקפל לבד',
            },
            baseId: 'waterbomb-base',
            diagram: {
                scale: 146,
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
                    { kind: 'mountain', from: [0, -0.707], to: [0, 0.707] },
                    {
                        kind: 'arrow',
                        from: [0.08, 0.847],
                        to: [0.08, 0.3],
                        bend: 0,
                    },
                    {
                        kind: 'arrow',
                        from: [0.08, -0.847],
                        to: [0.08, -0.3],
                        bend: 0,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Halfway, it looks like this. The top and bottom go in between the two sides. Press flat into a triangle.',
                he: 'באמצע הקיפול זה נראה כך. החלק העליון והתחתון נכנסים בין שני הצדדים. השטיחו למשולש.',
            },
            tip: {
                en: 'like an open mouth',
                he: 'כמו פה פתוח',
            },
            baseId: 'waterbomb-base',
            diagram: {
                scale: 145,
                origin: [149, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.707, -0.707],
                            [0.707, 0.707],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.707, 0.707],
                            [0.523, 0.184],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.707, -0.707],
                            [0.523, -0.184],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.523, 0.184],
                            [0.123, 0.707],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.523, -0.184],
                            [0.123, -0.707],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.123, 0.707],
                            [0.123, -0.707],
                        ],
                        face: 'flap',
                    },
                    { kind: 'arrow', from: [0.03, 0], to: [0.55, 0], bend: 0 },
                    {
                        kind: 'arrow',
                        from: [0.42, 0.85],
                        to: [0.47, 0.3],
                        bend: 0.15,
                    },
                    {
                        kind: 'arrow',
                        from: [0.42, -0.85],
                        to: [0.47, -0.3],
                        bend: -0.15,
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
                scale: 145,
                origin: [136, 150],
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
                scale: 145,
                origin: [135, 150],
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
                en: 'Turn the paper over, from side to side.',
                he: 'הפכו את הנייר, מצד לצד.',
            },
            tip: {
                en: 'this is the front',
                he: 'זה הצד הקדמי',
            },
            diagram: {
                scale: 145,
                origin: [131, 160],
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
                            [0.707, 0],
                            [0.707, -0.707],
                            [0, 0],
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
                        kind: 'poly',
                        points: [
                            [0.946, 0.326],
                            [0.707, -0.163],
                            [0, 0],
                        ],
                        face: 'flap',
                    },
                    { kind: 'turnOver', at: [0.1, 0.85] },
                ],
            },
        },
        {
            instruction: {
                en: 'Draw an eye.',
                he: 'ציירו עין.',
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
