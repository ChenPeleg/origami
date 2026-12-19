// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const pig: Guide = {
    id: 'pig',
    name: {
        en: 'Little Pig',
        he: 'חזרזיר',
    },
    description: {
        en: 'A round little pig that stands on its own four legs.',
        he: 'חזרזיר עגלגל שעומד על ארבע רגליים.',
    },
    coverAlt: {
        en: 'A folded paper pig with short legs, a flat snout and a small tail.',
        he: 'חזרזיר מנייר מקופל עם רגליים קצרות, חרטום שטוח וזנב קטן.',
    },
    level: 1,
    sheets: 1,
    minutes: 8,
    tape: 'dots',
    paperColor: '#EAABB7',
    flapColor: '#DD95A3',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן', 'ציוד_עט'],
    cover: {
        scale: 260,
        origin: [201, 177],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [-0.604, 0.179],
                    [-0.631, 0.076],
                    [-0.5, 0],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [-0.631, 0.076],
                    [-0.354, 0.354],
                    [0.354, 0.354],
                    [0.625, 0.083],
                    [0.61, 0],
                    [-0.5, 0],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0.354, 0.354],
                    [-0.354, 0.354],
                    [-0.354, 0],
                    [0.354, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.354, 0.354],
                    [-0.631, 0.076],
                    [-0.5, 0],
                    [-0.207, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0.354, 0.354],
                    [0.625, 0.083],
                    [0.61, 0],
                    [0.207, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0.354, 0.354],
                    [0.354, -0.146],
                    [0.207, 0],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [-0.354, 0.354],
                    [-0.354, -0.146],
                    [-0.207, 0],
                ],
                face: 'flap',
            },
            { kind: 'eye', at: [0.46, 0.14] },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Place the paper colored side down. Fold the top and bottom edges to the middle.',
                he: 'הניחו את הנייר כשהצד הצבעוני למטה. קפלו את הקצה העליון ואת הקצה התחתון אל האמצע.',
            },
            tip: {
                en: 'edges just touch',
                he: 'הקצוות רק נוגעים',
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
                        face: 'back',
                    },
                    {
                        kind: 'valley',
                        from: [-0.757, 0.354],
                        to: [0.757, 0.354],
                    },
                    {
                        kind: 'arrow',
                        from: [0, 0.675],
                        to: [0, 0.032],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.757, -0.354],
                        to: [0.757, -0.354],
                    },
                    {
                        kind: 'arrow',
                        from: [0, -0.675],
                        to: [0, -0.032],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the left and right edges to the middle.',
                he: 'קפלו את הקצה השמאלי ואת הקצה הימני אל האמצע.',
            },
            tip: {
                en: 'like two doors',
                he: 'כמו שתי דלתות',
            },
            diagram: {
                scale: 246,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.707, -0.354],
                            [0.707, 0.354],
                            [-0.707, 0.354],
                            [-0.707, -0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.707, 0.354],
                            [0.707, 0],
                            [-0.707, 0],
                            [-0.707, 0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.707, 0],
                            [0.707, 0],
                            [0.707, -0.354],
                            [-0.707, -0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [-0.354, -0.404],
                        to: [-0.354, 0.404],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.675, 0],
                        to: [-0.032, 0],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [0.354, -0.404],
                        to: [0.354, 0.404],
                    },
                    {
                        kind: 'arrow',
                        from: [0.675, 0],
                        to: [0.032, 0],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'On the right side, take the top layer at the middle and pull it out. The loose corners under it stay at the center. Press flat into a point.',
                he: 'בצד ימין, תפסו את אמצע השכבה העליונה ומשכו אותה החוצה. הפינות החופשיות שמתחתיה נשארות במרכז. השטיחו לקצה מחודד.',
            },
            tip: {
                en: 'one point',
                he: 'קצה אחד',
            },
            diagram: {
                scale: 246,
                origin: [162, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.354],
                            [-0.354, 0.354],
                            [-0.354, -0.354],
                            [0.354, -0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0],
                            [-0.354, 0],
                            [-0.354, 0.354],
                            [0.354, 0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0],
                            [0.354, 0],
                            [0.354, -0.354],
                            [-0.354, -0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [0, 0.354],
                            [0, -0.354],
                            [-0.354, -0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [0, 0.354],
                            [0.354, 0.354],
                            [0.354, -0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'arrow',
                        from: [0.05, 0],
                        to: [0.66, 0],
                        bend: -0.2,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Pull out the left side in the same way.',
                he: 'משכו החוצה באותו אופן את הצד השמאלי.',
            },
            tip: {
                en: 'two points, left and right',
                he: 'שני קצוות, שמאל וימין',
            },
            diagram: {
                scale: 246,
                origin: [194, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [0.354, 0.354],
                            [0.707, 0],
                            [0.354, -0.354],
                            [-0.354, -0.354],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [0.354, 0.354],
                            [0.354, 0],
                            [-0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0.354, -0.354],
                            [0.354, 0],
                            [-0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.354],
                            [0.707, 0],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, -0.354],
                            [0.707, 0],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.354],
                            [-0.354, -0.354],
                            [-0.354, 0.354],
                            [0, 0.354],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'arrow',
                        from: [-0.05, 0],
                        to: [-0.66, 0],
                        bend: 0.2,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the bottom half behind.',
                he: 'קפלו את החצי התחתון לאחור.',
            },
            tip: {
                en: 'a mountain fold',
                he: 'זה קיפול הר',
            },
            diagram: {
                scale: 229,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [0.354, 0.354],
                            [0.707, 0],
                            [0.354, -0.354],
                            [-0.354, -0.354],
                            [-0.707, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [0.354, 0.354],
                            [0.354, 0],
                            [-0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [0.354, -0.354],
                            [0.354, 0],
                            [-0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.354],
                            [0.707, 0],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [-0.707, 0],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, -0.354],
                            [0.707, 0],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, -0.354],
                            [-0.707, 0],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    { kind: 'mountain', from: [-0.757, 0], to: [0.757, 0] },
                    {
                        kind: 'arrowBehind',
                        from: [0, -0.322],
                        to: [0, 0.322],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the two front corners down to make legs.',
                he: 'קפלו את שתי הפינות הקדמיות כלפי מטה כדי ליצור רגליים.',
            },
            tip: {
                en: 'legs point straight down',
                he: 'הרגליים ישר למטה',
            },
            diagram: {
                scale: 229,
                origin: [200, 183],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [0.354, 0.354],
                            [0.707, 0],
                            [-0.707, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [0.354, 0.354],
                            [0.354, 0],
                            [-0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.354],
                            [0.707, 0],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [-0.707, 0],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    { kind: 'valley', from: [0.373, 0.4], to: [0.188, -0.046] },
                    {
                        kind: 'arrow',
                        from: [0.034, 0.021],
                        to: [0.345, -0.108],
                        bend: 0.4,
                    },
                    {
                        kind: 'valley',
                        from: [-0.373, 0.4],
                        to: [-0.188, -0.046],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.034, 0.021],
                        to: [-0.345, -0.108],
                        bend: -0.4,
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
                scale: 229,
                origin: [200, 190],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [0.354, 0.354],
                            [0.707, 0],
                            [-0.707, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [0.354, 0.354],
                            [0.354, 0],
                            [-0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.354],
                            [0.707, 0],
                            [0.207, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [-0.707, 0],
                            [-0.207, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.354],
                            [0.354, -0.146],
                            [0.207, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [-0.354, -0.146],
                            [-0.207, 0],
                        ],
                        face: 'flap',
                    },
                    { kind: 'turnOver', at: [0, 0.5] },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the two corners on this side down in the same way.',
                he: 'קפלו באותו אופן את שתי הפינות בצד הזה.',
            },
            tip: {
                en: 'four legs',
                he: 'ארבע רגליים',
            },
            diagram: {
                scale: 229,
                origin: [200, 179],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.354],
                            [0.207, 0],
                            [0.354, -0.146],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [-0.207, 0],
                            [-0.354, -0.146],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.707, 0],
                            [-0.354, 0.354],
                            [0.354, 0.354],
                            [0.707, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.354],
                            [-0.354, 0.354],
                            [-0.354, 0],
                            [0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [-0.707, 0],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.354],
                            [0.707, 0],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    { kind: 'valley', from: [0.373, 0.4], to: [0.188, -0.046] },
                    {
                        kind: 'arrow',
                        from: [0.034, 0.021],
                        to: [0.345, -0.108],
                        bend: 0.4,
                    },
                    {
                        kind: 'valley',
                        from: [-0.373, 0.4],
                        to: [-0.188, -0.046],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.034, 0.021],
                        to: [-0.345, -0.108],
                        bend: -0.4,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Push the right tip straight in between the layers to make a flat snout.',
                he: 'דחפו את הקצה הימני ישר פנימה, בין השכבות, כדי ליצור חרטום שטוח.',
            },
            tip: {
                en: 'an inside reverse fold',
                he: 'קיפול הפוך פנימי',
            },
            diagram: {
                scale: 229,
                origin: [192, 174],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.707, 0],
                            [-0.354, 0.354],
                            [0.354, 0.354],
                            [0.707, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.354],
                            [-0.354, 0.354],
                            [-0.354, 0],
                            [0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [-0.707, 0],
                            [-0.207, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.354],
                            [0.707, 0],
                            [0.207, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.354],
                            [0.354, -0.146],
                            [0.207, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [-0.354, -0.146],
                            [-0.207, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [0.601, -0.049],
                        to: [0.633, 0.132],
                    },
                    {
                        kind: 'arrow',
                        from: [0.78, 0.03],
                        to: [0.64, 0.03],
                        bend: 0,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Push the left tip up between the layers to make a tail.',
                he: 'דחפו את הקצה השמאלי כלפי מעלה, בין השכבות, כדי ליצור זנב.',
            },
            tip: {
                en: 'the same kind of fold',
                he: 'אותו סוג של קיפול',
            },
            diagram: {
                scale: 229,
                origin: [209, 174],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.707, 0],
                            [-0.354, 0.354],
                            [0.354, 0.354],
                            [0.625, 0.083],
                            [0.61, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.354],
                            [-0.354, 0.354],
                            [-0.354, 0],
                            [0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [-0.707, 0],
                            [-0.207, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.354],
                            [0.625, 0.083],
                            [0.61, 0],
                            [0.207, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.354],
                            [0.354, -0.146],
                            [0.207, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [-0.354, -0.146],
                            [-0.207, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [-0.457, -0.025],
                        to: [-0.675, 0.101],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.69, 0.005],
                        to: [-0.599, 0.162],
                        bend: -0.4,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Spread the legs a little so the pig can stand. Draw the eyes.',
                he: 'פתחו מעט את הרגליים כדי שהחזרזיר יעמוד. ציירו עיניים.',
            },
            tip: {
                en: 'oink!',
                he: 'אוינק!',
            },
            diagram: {
                scale: 260,
                origin: [201, 177],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.604, 0.179],
                            [-0.631, 0.076],
                            [-0.5, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.631, 0.076],
                            [-0.354, 0.354],
                            [0.354, 0.354],
                            [0.625, 0.083],
                            [0.61, 0],
                            [-0.5, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.354],
                            [-0.354, 0.354],
                            [-0.354, 0],
                            [0.354, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [-0.631, 0.076],
                            [-0.5, 0],
                            [-0.207, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.354],
                            [0.625, 0.083],
                            [0.61, 0],
                            [0.207, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.354, 0.354],
                            [0.354, -0.146],
                            [0.207, 0],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.354, 0.354],
                            [-0.354, -0.146],
                            [-0.207, 0],
                        ],
                        face: 'flap',
                    },
                    { kind: 'eye', at: [0.46, 0.14] },
                ],
            },
        },
    ],
};
