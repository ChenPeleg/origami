// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const petalFold: Guide = {
    id: 'petal-fold',
    kind: 'fold',
    name: {
        en: 'Petal Fold',
        he: 'קיפול עלה כותרת',
    },
    description: {
        en: 'Lift one corner and let the sides come in, to make a long point. It turns the square base into the bird base.',
        he: 'מרימים פינה אחת והצדדים נכנסים פנימה, וכך נוצר קצה ארוך. זה הקיפול שהופך את בסיס הריבוע לבסיס ציפור.',
    },
    coverAlt: {
        en: 'A folded paper diamond with a long petal lifted to the top.',
        he: 'מעוין מנייר מקופל עם עלה ארוך שהורם למעלה.',
    },
    level: 2,
    sheets: 1,
    minutes: 5,
    tape: 'dots',
    paperColor: '#C98A3D',
    flapColor: '#B2752B',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 175,
        origin: [200, 99],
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
            baseId: 'square-base',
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
            baseId: 'square-base',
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
            baseId: 'square-base',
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
                en: 'You made two petal folds, one in front and one behind.',
                he: 'יצרתם שני קיפולי עלה כותרת, אחד מלפנים ואחד מאחור.',
            },
            tip: {
                en: 'like opening a flower',
                he: 'כמו פרח שנפתח',
            },
            diagram: {
                scale: 175,
                origin: [200, 99],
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
                ],
            },
        },
    ],
};
