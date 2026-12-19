// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const jumpingFrog: Guide = {
    id: 'jumping-frog',
    name: {
        en: 'Jumping Frog',
        he: 'צפרדע קופצת',
    },
    description: {
        en: 'Press its back, let go, and it jumps. Have a race!',
        he: 'לוחצים על הגב, משחררים, והיא קופצת. אפשר לערוך תחרות!',
    },
    coverAlt: {
        en: 'A folded paper frog with a pointed head, two front legs and two back legs.',
        he: 'צפרדע מנייר מקופל עם ראש מחודד, שתי רגליים קדמיות ושתיים אחוריות.',
    },
    level: 2,
    sheets: 1,
    minutes: 10,
    tape: 'stripes',
    paperColor: '#94BB91',
    flapColor: '#77AD74',
    requirementKeys: ['ציוד_דף_מלבני', 'ציוד_שולחן', 'ציוד_עט'],
    cover: {
        scale: 240,
        origin: [200, 134],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [0.09, -0.27],
                    [0.27, -0.582],
                    [0.318, -0.402],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.318, -0.402],
                    [-0.27, -0.582],
                    [-0.09, -0.27],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0.225, -0.495],
                    [-0.225, -0.495],
                    [-0.318, -0.402],
                    [-0.09, -0.27],
                    [0.09, -0.27],
                    [0.318, -0.402],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0.225, -0.495],
                    [0.318, -0.402],
                    [0.09, -0.27],
                    [0, -0.27],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.225, -0.495],
                    [-0.318, -0.402],
                    [-0.09, -0.27],
                    [0, -0.27],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.225, -0.135],
                    [-0.225, -0.495],
                    [0.225, -0.495],
                    [0.225, -0.135],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [0.197, 0.404],
                    [0.277, 0.173],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.277, 0.173],
                    [-0.197, 0.404],
                    [0, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0.45],
                    [-0.277, 0.173],
                    [0, 0],
                    [0.277, 0.173],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0.45],
                    [0, 0],
                    [0.277, 0.173],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0.45],
                    [0, 0],
                    [-0.277, 0.173],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0.45],
                    [-0.225, 0.225],
                    [-0.225, -0.225],
                    [0.225, -0.225],
                    [0.225, 0.225],
                ],
                face: 'front',
            },
            { kind: 'eye', at: [-0.09, 0.24] },
            { kind: 'eye', at: [0.09, 0.24] },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Use a square cut in half. Place it upright, colored side down. Fold each top corner to the opposite edge, and open it each time.',
                he: 'השתמשו בריבוע חתוך לחצי. הניחו אותו לאורך, הצד הצבעוני למטה. קפלו כל פינה עליונה אל הצלע שממול, ופתחו בכל פעם.',
            },
            tip: {
                en: 'an X at the top',
                he: 'איקס בחלק העליון',
            },
            baseId: 'waterbomb-base',
            diagram: {
                scale: 135,
                origin: [200, 152],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.45, -0.9],
                            [0.45, -0.9],
                            [0.45, 0.9],
                            [-0.45, 0.9],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'valley',
                        from: [-0.485, -0.035],
                        to: [0.485, 0.935],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.396, 0.846],
                        to: [0.396, 0.054],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [0.485, -0.035],
                        to: [-0.485, 0.935],
                    },
                    {
                        kind: 'arrow',
                        from: [0.396, 0.846],
                        to: [-0.396, 0.054],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn the paper over. Fold the top edge down through the middle of the X, then open it again.',
                he: 'הפכו את הנייר. קפלו את הקצה העליון כלפי מטה דרך אמצע האיקס, ופתחו שוב.',
            },
            tip: {
                en: 'colored side up now',
                he: 'עכשיו הצד הצבעוני למעלה',
            },
            baseId: 'waterbomb-base',
            diagram: {
                scale: 135,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.45, -0.9],
                            [-0.45, -0.9],
                            [-0.45, 0.9],
                            [0.45, 0.9],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'crease',
                        from: [0.422, 0.028],
                        to: [-0.422, 0.872],
                    },
                    {
                        kind: 'crease',
                        from: [0.422, 0.872],
                        to: [-0.422, 0.028],
                    },
                    { kind: 'valley', from: [-0.5, 0.45], to: [0.5, 0.45] },
                    {
                        kind: 'arrow',
                        from: [0, 0.86],
                        to: [0, 0.04],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn it back over. Push both sides in at the middle of the X, and flatten the top into a triangle.',
                he: 'הפכו בחזרה. דחפו פנימה את שני הצדדים באמצע האיקס, והשטיחו את החלק העליון למשולש.',
            },
            tip: {
                en: 'follow the creases',
                he: 'ללכת לפי הקווים',
            },
            baseId: 'waterbomb-base',
            diagram: {
                scale: 135,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.45, -0.9],
                            [0.45, -0.9],
                            [0.45, 0.9],
                            [-0.45, 0.9],
                        ],
                        face: 'back',
                    },
                    { kind: 'valley', from: [-0.45, 0], to: [0.45, 0.9] },
                    { kind: 'valley', from: [0.45, 0], to: [-0.45, 0.9] },
                    { kind: 'mountain', from: [-0.45, 0.45], to: [0.45, 0.45] },
                    {
                        kind: 'arrow',
                        from: [-0.61, 0.51],
                        to: [-0.14, 0.51],
                        bend: 0,
                    },
                    {
                        kind: 'arrow',
                        from: [0.61, 0.51],
                        to: [0.14, 0.51],
                        bend: 0,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the two loose corners of the triangle up and a little outward. These are the front legs.',
                he: 'קפלו את שתי הפינות החופשיות של המשולש כלפי מעלה ומעט החוצה. אלה הרגליים הקדמיות.',
            },
            tip: {
                en: 'top flaps only',
                he: 'רק הדשים העליונים',
            },
            diagram: {
                scale: 135,
                origin: [200, 120],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.45],
                            [0.45, 0],
                            [0.45, -0.9],
                            [-0.45, -0.9],
                            [-0.45, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.45],
                            [0.45, 0],
                            [-0.45, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [-0.042, -0.026],
                        to: [0.319, 0.2],
                    },
                    {
                        kind: 'arrow',
                        from: [0.413, 0.01],
                        to: [0.19, 0.366],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [0.042, -0.026],
                        to: [-0.319, 0.2],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.413, 0.01],
                        to: [-0.19, 0.366],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both long sides to the middle, sliding them under the front legs.',
                he: 'קפלו את שני הצדדים הארוכים אל האמצע, והחליקו אותם מתחת לרגליים הקדמיות.',
            },
            tip: {
                en: 'a narrow body',
                he: 'גוף צר',
            },
            diagram: {
                scale: 135,
                origin: [200, 116],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.45],
                            [0.45, 0],
                            [0.45, -0.9],
                            [-0.45, -0.9],
                            [-0.45, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.45],
                            [0, 0],
                            [0.45, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.45],
                            [0, 0],
                            [-0.45, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.45],
                            [0.277, 0.173],
                            [0, 0],
                            [-0.277, 0.173],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.197, 0.404],
                            [0.277, 0.173],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.197, 0.404],
                            [-0.277, 0.173],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [0.225, -0.95],
                        to: [0.225, 0.275],
                    },
                    {
                        kind: 'arrow',
                        from: [0.43, -0.44],
                        to: [0.02, -0.44],
                        bend: -0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.225, -0.95],
                        to: [-0.225, 0.275],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.43, -0.44],
                        to: [-0.02, -0.44],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the bottom edge up a little. Then pull the two loose corners hidden inside it out to the sides, and press flat.',
                he: 'קפלו מעט את הקצה התחתון כלפי מעלה. אחר כך משכו החוצה לצדדים את שתי הפינות החופשיות שבתוכו, והשטיחו.',
            },
            tip: {
                en: 'it looks like a boat',
                he: 'זה נראה כמו סירה',
            },
            diagram: {
                scale: 135,
                origin: [200, 120],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.45],
                            [0.225, 0.225],
                            [0.225, -0.9],
                            [-0.225, -0.9],
                            [-0.225, 0.225],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.45],
                            [0, 0],
                            [0.225, 0],
                            [0.225, 0.225],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.45],
                            [0, 0],
                            [-0.225, 0],
                            [-0.225, 0.225],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.225, 0.225],
                            [0, 0],
                            [0, -0.9],
                            [0.225, -0.9],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.225, -0.9],
                            [0, -0.9],
                            [0, 0],
                            [-0.225, 0.225],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.45],
                            [0.277, 0.173],
                            [0, 0],
                            [-0.277, 0.173],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.197, 0.404],
                            [0.277, 0.173],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.197, 0.404],
                            [-0.277, 0.173],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [-0.275, -0.675],
                        to: [0.275, -0.675],
                    },
                    {
                        kind: 'arrow',
                        from: [0, -0.88],
                        to: [0, -0.47],
                        bend: 0.3,
                    },
                    {
                        kind: 'arrow',
                        from: [0.06, -0.405],
                        to: [0.473, -0.405],
                        bend: -0.2,
                    },
                    {
                        kind: 'arrow',
                        from: [-0.06, -0.405],
                        to: [-0.473, -0.405],
                        bend: 0.2,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both points down. These are the back legs.',
                he: 'קפלו את שני הקצוות כלפי מטה. אלה הרגליים האחוריות.',
            },
            tip: {
                en: 'feet point outward',
                he: 'כפות הרגליים החוצה',
            },
            diagram: {
                scale: 209,
                origin: [200, 121],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.45],
                            [0.225, 0.225],
                            [0.225, -0.675],
                            [-0.225, -0.675],
                            [-0.225, 0.225],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.45],
                            [0, 0],
                            [0.225, 0],
                            [0.225, 0.225],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.45],
                            [0, 0],
                            [-0.225, 0],
                            [-0.225, 0.225],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.225, 0.225],
                            [0, 0],
                            [0, -0.45],
                            [0.225, -0.675],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.45],
                            [0, 0],
                            [-0.225, 0.225],
                            [-0.225, -0.675],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.45],
                            [0.277, 0.173],
                            [0, 0],
                            [-0.277, 0.173],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.197, 0.404],
                            [0.277, 0.173],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.197, 0.404],
                            [-0.277, 0.173],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.225, -0.675],
                            [0.225, -0.675],
                            [0.45, -0.45],
                            [-0.45, -0.45],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [0.047, -0.425],
                        to: [0.362, -0.607],
                    },
                    {
                        kind: 'arrow',
                        from: [0.42, -0.458],
                        to: [0.262, -0.732],
                        bend: -0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.047, -0.425],
                        to: [-0.362, -0.607],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.42, -0.458],
                        to: [-0.262, -0.732],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the lower part up across the body. Then fold it back down a little higher, to make a zigzag.',
                he: 'קפלו את החלק התחתון כלפי מעלה לרוחב הגוף. אחר כך קפלו אותו בחזרה כלפי מטה, מעט גבוה יותר, כדי ליצור זיגזג.',
            },
            tip: {
                en: 'this is the spring',
                he: 'זה הקפיץ',
            },
            diagram: {
                scale: 204,
                origin: [198, 118],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.45],
                            [0.225, 0.225],
                            [0.225, -0.675],
                            [-0.225, -0.675],
                            [-0.225, 0.225],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.45],
                            [0, 0],
                            [0.225, 0],
                            [0.225, 0.225],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.45],
                            [0, 0],
                            [-0.225, 0],
                            [-0.225, 0.225],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.225, 0.225],
                            [0, 0],
                            [0, -0.45],
                            [0.225, -0.675],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.45],
                            [0, 0],
                            [-0.225, 0.225],
                            [-0.225, -0.675],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.45],
                            [0.277, 0.173],
                            [0, 0],
                            [-0.277, 0.173],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.197, 0.404],
                            [0.277, 0.173],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.197, 0.404],
                            [-0.277, 0.173],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.225, -0.675],
                            [0.225, -0.675],
                            [0.318, -0.582],
                            [0.09, -0.45],
                            [-0.09, -0.45],
                            [-0.318, -0.582],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.318, -0.582],
                            [0.27, -0.762],
                            [0.09, -0.45],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.318, -0.582],
                            [-0.27, -0.762],
                            [-0.09, -0.45],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'mountain',
                        from: [-0.27, -0.315],
                        to: [0.27, -0.315],
                    },
                    {
                        kind: 'valley',
                        from: [-0.27, -0.225],
                        to: [0.27, -0.225],
                    },
                    {
                        kind: 'arrow',
                        from: [0.338, -0.337],
                        to: [0.338, 0.023],
                        bend: 0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn the frog over and draw the eyes. Press the back edge, slide your finger off, and it jumps!',
                he: 'הפכו את הצפרדע וציירו עיניים. לחצו על הקצה האחורי, החליקו את האצבע, והיא תקפוץ!',
            },
            tip: {
                en: 'ribbit!',
                he: 'קוואק!',
            },
            diagram: {
                scale: 240,
                origin: [200, 134],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.09, -0.27],
                            [0.27, -0.582],
                            [0.318, -0.402],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.318, -0.402],
                            [-0.27, -0.582],
                            [-0.09, -0.27],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.225, -0.495],
                            [-0.225, -0.495],
                            [-0.318, -0.402],
                            [-0.09, -0.27],
                            [0.09, -0.27],
                            [0.318, -0.402],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.225, -0.495],
                            [0.318, -0.402],
                            [0.09, -0.27],
                            [0, -0.27],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.225, -0.495],
                            [-0.318, -0.402],
                            [-0.09, -0.27],
                            [0, -0.27],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.225, -0.135],
                            [-0.225, -0.495],
                            [0.225, -0.495],
                            [0.225, -0.135],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.197, 0.404],
                            [0.277, 0.173],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.277, 0.173],
                            [-0.197, 0.404],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.45],
                            [-0.277, 0.173],
                            [0, 0],
                            [0.277, 0.173],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.45],
                            [0, 0],
                            [0.277, 0.173],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.45],
                            [0, 0],
                            [-0.277, 0.173],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.45],
                            [-0.225, 0.225],
                            [-0.225, -0.225],
                            [0.225, -0.225],
                            [0.225, 0.225],
                        ],
                        face: 'front',
                    },
                    { kind: 'eye', at: [-0.09, 0.24] },
                    { kind: 'eye', at: [0.09, 0.24] },
                ],
            },
        },
    ],
};
