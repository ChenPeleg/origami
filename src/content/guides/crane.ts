// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const crane: Guide = {
    id: 'crane',
    name: {
        en: 'Crane',
        he: 'עגור',
    },
    description: {
        en: 'The most famous origami model of all, a symbol of peace and luck.',
        he: 'מודל האוריגמי המפורסם מכולם, סמל לשלום ולמזל.',
    },
    coverAlt: {
        en: 'A folded paper crane with spread wings, a long neck and a pointed tail.',
        he: 'עגור מנייר מקופל עם כנפיים פרושות, צוואר ארוך וזנב מחודד.',
    },
    level: 2,
    sheets: 1,
    minutes: 15,
    tape: 'stripes',
    paperColor: '#D9534F',
    flapColor: '#C24440',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 260,
        origin: [196, 114],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [0.221, -0.076],
                    [0.123, 0.291],
                    [-0.159, -0.076],
                    [-0.159, -0.2],
                    [0.159, -0.2],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0.341, -0.108],
                    [0.211, 0.057],
                    [0.255, 0.061],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.34],
                    [-0.31, 0.243],
                    [-0.125, -0.371],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.34],
                    [0.211, 0.057],
                    [0.255, 0.061],
                    [0.125, -0.371],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [0, -0.34],
                    [0.125, -0.371],
                    [0.166, -0.166],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [0, -0.34],
                    [-0.125, -0.371],
                    [-0.166, -0.166],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [0.166, -0.166],
                    [0.141, -0.293],
                    [-0.141, -0.293],
                    [-0.166, -0.166],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.34],
                    [0, -0.235],
                    [0.166, -0.166],
                    [0.125, -0.371],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0, -0.34],
                    [0, -0.235],
                    [-0.166, -0.166],
                    [-0.125, -0.371],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0.136, -0.293],
                    [-0.215, -0.569],
                    [-0.244, -0.293],
                    [-0.159, -0.2],
                    [0.159, -0.2],
                ],
                face: 'flap',
            },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Place the paper with one corner pointing at you, colored side down. Fold it edge to edge both ways, and open it each time.',
                he: 'הניחו את הנייר כשפינה אחת פונה אליכם והצד הצבעוני למטה. קפלו אותו צלע אל צלע בשני הכיוונים, ופתחו בכל פעם.',
            },
            tip: {
                en: 'an X of creases',
                he: 'קווים בצורת איקס',
            },
            baseId: 'bird-base',
            diagram: {
                scale: 124,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [1, 0],
                            [0, -1],
                            [-1, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'valley',
                        from: [-0.535, -0.535],
                        to: [0.535, 0.535],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.42, 0.42],
                        to: [0.42, -0.42],
                        bend: 0.25,
                    },
                    {
                        kind: 'valley',
                        from: [-0.535, 0.535],
                        to: [0.535, -0.535],
                    },
                    {
                        kind: 'arrow',
                        from: [0.42, 0.42],
                        to: [-0.42, -0.42],
                        bend: -0.25,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn the paper over. Fold the top corner down to the bottom corner, then open it again.',
                he: 'הפכו את הנייר. קפלו את הפינה העליונה אל הפינה התחתונה ופתחו שוב.',
            },
            tip: {
                en: 'colored side up now',
                he: 'עכשיו הצד הצבעוני למעלה',
            },
            baseId: 'bird-base',
            diagram: {
                scale: 124,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [-1, 0],
                            [0, -1],
                            [1, 0],
                        ],
                        face: 'front',
                    },
                    { kind: 'valley', from: [-1.05, 0], to: [1.05, 0] },
                    {
                        kind: 'arrow',
                        from: [0, 0.88],
                        to: [0, -0.88],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Turn it back over. Bring the left, right and top corners down to the bottom corner, and flatten the paper into a small square.',
                he: 'הפכו בחזרה. הביאו את הפינות השמאלית, הימנית והעליונה אל הפינה התחתונה, והשטיחו את הנייר לריבוע קטן.',
            },
            tip: {
                en: 'follow the creases',
                he: 'ללכת לפי הקווים',
            },
            baseId: 'bird-base',
            diagram: {
                scale: 124,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 1],
                            [1, 0],
                            [0, -1],
                            [-1, 0],
                        ],
                        face: 'back',
                    },
                    { kind: 'valley', from: [-0.5, -0.5], to: [0.5, 0.5] },
                    { kind: 'valley', from: [-0.5, 0.5], to: [0.5, -0.5] },
                    { kind: 'mountain', from: [-1, 0], to: [1, 0] },
                    {
                        kind: 'arrow',
                        from: [0.9, -0.12],
                        to: [0.14, -0.86],
                        bend: 0.25,
                    },
                    {
                        kind: 'arrow',
                        from: [-0.9, -0.12],
                        to: [-0.14, -0.86],
                        bend: -0.25,
                    },
                    {
                        kind: 'arrow',
                        from: [0, 0.85],
                        to: [0, -0.7],
                        bend: -0.2,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'The open corners point at you. Fold both lower edges of the front layer to the middle line, then open them. Do the same behind.',
                he: 'הפינות הפתוחות פונות אליכם. קפלו את שתי הצלעות התחתונות של השכבה הקדמית אל קו האמצע ופתחו. חזרו על כך מאחור.',
            },
            tip: {
                en: 'only guide lines',
                he: 'רק קווי עזר',
            },
            baseId: 'bird-base',
            diagram: {
                scale: 248,
                origin: [200, 26],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0.5, -0.5],
                            [0, 0],
                            [-0.5, -0.5],
                        ],
                        face: 'front',
                    },
                    { kind: 'valley', from: [0, -1], to: [0.293, -0.293] },
                    { kind: 'valley', from: [0, -1], to: [-0.293, -0.293] },
                    {
                        kind: 'arrow',
                        from: [0.45, -0.5],
                        to: [0.04, -0.36],
                        bend: 0.3,
                    },
                    {
                        kind: 'arrow',
                        from: [-0.45, -0.5],
                        to: [-0.04, -0.36],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Lift the bottom corner of the front layer all the way up. The sides come in along your creases. Press flat, and do the same behind.',
                he: 'הרימו את הפינה התחתונה של השכבה הקדמית עד למעלה. הצדדים נכנסים פנימה לאורך הקווים. השטיחו וחזרו על כך מאחור.',
            },
            tip: {
                en: 'a petal fold',
                he: 'קיפול עלה כותרת',
            },
            baseId: 'bird-base',
            diagram: {
                scale: 190,
                origin: [200, 84],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0.5, -0.5],
                            [0, 0],
                            [-0.5, -0.5],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'valley',
                        from: [-0.293, -0.293],
                        to: [0.293, -0.293],
                    },
                    { kind: 'mountain', from: [0, -1], to: [0.293, -0.293] },
                    { kind: 'mountain', from: [0, -1], to: [-0.293, -0.293] },
                    {
                        kind: 'arrow',
                        from: [0, -0.88],
                        to: [0, 0.3],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Make the lower part narrow: fold both lower edges of the front layer to the middle line. Do the same behind.',
                he: 'הצרו את החלק התחתון: קפלו את שתי הצלעות התחתונות של השכבה הקדמית אל קו האמצע. חזרו על כך מאחור.',
            },
            tip: {
                en: 'leave a tiny gap',
                he: 'להשאיר רווח קטנטן',
            },
            diagram: {
                scale: 169,
                origin: [200, 96],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -1],
                            [0.293, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -1],
                            [-0.293, -0.293],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0, -0.293],
                            [0.293, -0.293],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0, -0.293],
                            [-0.293, -0.293],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.293, -0.293],
                            [0, 0.414],
                            [-0.293, -0.293],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.414],
                            [0, -0.293],
                            [-0.293, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.414],
                            [0, -0.293],
                            [0.293, -0.293],
                        ],
                        face: 'flap',
                    },
                    { kind: 'valley', from: [-0.01, -1.049], to: [0.2, 0.004] },
                    {
                        kind: 'arrow',
                        from: [0.265, -0.325],
                        to: [0.013, -0.275],
                        bend: -0.3,
                    },
                    { kind: 'valley', from: [0.01, -1.049], to: [-0.2, 0.004] },
                    {
                        kind: 'arrow',
                        from: [-0.265, -0.325],
                        to: [-0.013, -0.275],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Push each lower point up and out between its layers: one is the neck, one is the tail.',
                he: 'דחפו כל קצה תחתון החוצה ולמעלה, בין השכבות שלו: אחד הוא הצוואר ואחד הוא הזנב.',
            },
            tip: {
                en: 'two inside reverse folds',
                he: 'שני קיפולים הפוכים',
            },
            diagram: {
                scale: 169,
                origin: [200, 101],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -1],
                            [0.166, -0.166],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -1],
                            [-0.166, -0.166],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.19, -0.045],
                            [0, 0.414],
                            [-0.19, -0.045],
                            [-0.141, -0.293],
                            [0.141, -0.293],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.414],
                            [0, -0.293],
                            [-0.141, -0.293],
                            [-0.19, -0.045],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.414],
                            [0, -0.293],
                            [0.141, -0.293],
                            [0.19, -0.045],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.235],
                            [0.19, -0.045],
                            [0.141, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0, -0.235],
                            [0.166, -0.166],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.19, -0.045],
                            [0, -0.235],
                            [-0.141, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0, -0.235],
                            [-0.166, -0.166],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [-0.049, -0.328],
                        to: [0.174, -0.383],
                    },
                    {
                        kind: 'arrow',
                        from: [0.04, -0.923],
                        to: [0.309, 0.156],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [0.049, -0.328],
                        to: [-0.174, -0.383],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.04, -0.923],
                        to: [-0.309, 0.156],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Push the tip of the neck down to make the head.',
                he: 'דחפו את קצה הצוואר כלפי מטה כדי ליצור ראש.',
            },
            tip: {
                en: 'just a small one',
                he: 'ממש קטן',
            },
            diagram: {
                scale: 260,
                origin: [189, 156],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [-0.31, 0.243],
                            [-0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [0.31, 0.243],
                            [0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.34],
                            [0.125, -0.371],
                            [0.166, -0.166],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.34],
                            [-0.125, -0.371],
                            [-0.166, -0.166],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.19, -0.045],
                            [0, 0.414],
                            [-0.19, -0.045],
                            [-0.141, -0.293],
                            [0.141, -0.293],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.414],
                            [0, -0.293],
                            [-0.141, -0.293],
                            [-0.19, -0.045],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.414],
                            [0, -0.293],
                            [0.141, -0.293],
                            [0.19, -0.045],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.235],
                            [0.19, -0.045],
                            [0.141, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [0, -0.235],
                            [0.166, -0.166],
                            [0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.19, -0.045],
                            [0, -0.235],
                            [-0.141, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [0, -0.235],
                            [-0.166, -0.166],
                            [-0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'valley',
                        from: [0.162, 0.053],
                        to: [0.305, 0.066],
                    },
                    {
                        kind: 'arrow',
                        from: [0.301, 0.221],
                        to: [0.328, -0.088],
                        bend: 0.5,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the front wing down. Fold the back wing down behind.',
                he: 'קפלו את הכנף הקדמית כלפי מטה. קפלו את הכנף האחורית כלפי מטה, לאחור.',
            },
            tip: {
                en: 'as low as it goes',
                he: 'הכי נמוך שאפשר',
            },
            diagram: {
                scale: 215,
                origin: [197, 115],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.341, -0.108],
                            [0.211, 0.057],
                            [0.255, 0.061],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [-0.31, 0.243],
                            [-0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [0.211, 0.057],
                            [0.255, 0.061],
                            [0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.34],
                            [0.125, -0.371],
                            [0.166, -0.166],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.34],
                            [-0.125, -0.371],
                            [-0.166, -0.166],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.19, -0.045],
                            [0, 0.414],
                            [-0.19, -0.045],
                            [-0.141, -0.293],
                            [0.141, -0.293],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.414],
                            [0, -0.293],
                            [-0.141, -0.293],
                            [-0.19, -0.045],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0.414],
                            [0, -0.293],
                            [0.141, -0.293],
                            [0.19, -0.045],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.235],
                            [0.19, -0.045],
                            [0.141, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [0, -0.235],
                            [0.166, -0.166],
                            [0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.19, -0.045],
                            [0, -0.235],
                            [-0.141, -0.293],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [0, -0.235],
                            [-0.166, -0.166],
                            [-0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    { kind: 'valley', from: [-0.209, -0.2], to: [0.209, -0.2] },
                    {
                        kind: 'arrow',
                        from: [0, 0.337],
                        to: [0, -0.737],
                        bend: 0.35,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Pull the wings gently apart so the back puffs up a little.',
                he: 'משכו בעדינות את הכנפיים לצדדים, כך שהגב יתנפח מעט.',
            },
            tip: {
                en: 'make a wish',
                he: 'להביע משאלה',
            },
            diagram: {
                scale: 260,
                origin: [196, 114],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.221, -0.076],
                            [0.123, 0.291],
                            [-0.159, -0.076],
                            [-0.159, -0.2],
                            [0.159, -0.2],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.341, -0.108],
                            [0.211, 0.057],
                            [0.255, 0.061],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [-0.31, 0.243],
                            [-0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [0.211, 0.057],
                            [0.255, 0.061],
                            [0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.34],
                            [0.125, -0.371],
                            [0.166, -0.166],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.34],
                            [-0.125, -0.371],
                            [-0.166, -0.166],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.166, -0.166],
                            [0.141, -0.293],
                            [-0.141, -0.293],
                            [-0.166, -0.166],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [0, -0.235],
                            [0.166, -0.166],
                            [0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.34],
                            [0, -0.235],
                            [-0.166, -0.166],
                            [-0.125, -0.371],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.136, -0.293],
                            [-0.215, -0.569],
                            [-0.244, -0.293],
                            [-0.159, -0.2],
                            [0.159, -0.2],
                        ],
                        face: 'flap',
                    },
                ],
            },
        },
    ],
};
