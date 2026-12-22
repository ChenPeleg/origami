// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';

export const paperBoat: Guide = {
    id: 'paper-boat',
    name: {
        en: 'Paper Boat',
        he: 'סירת נייר',
    },
    description: {
        en: 'The classic boat that everyone should know how to fold. It floats!',
        he: 'הסירה הקלאסית שכל אחד צריך לדעת לקפל. היא צפה!',
    },
    coverAlt: {
        en: 'A folded paper boat with a colored hull and a white triangle in the middle.',
        he: 'סירת נייר מקופלת עם גוף צבעוני ומשולש לבן באמצע.',
    },
    level: 2,
    sheets: 1,
    minutes: 8,
    tape: 'bands',
    paperColor: '#7DA8C9',
    flapColor: '#5D95BF',
    requirementKeys: ['ציוד_דף_מלבני', 'ציוד_שולחן'],
    cover: {
        scale: 217,
        origin: [200, 161],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [-0.8, 0.12],
                    [0, -0.06],
                    [0.8, 0.12],
                    [0, 0.04],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [-0.36, -0.05],
                    [0, 0.46],
                    [0.36, -0.05],
                    [0, -0.3],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [-0.8, 0.12],
                    [0, -0.06],
                    [0.8, 0.12],
                    [0.45, -0.36],
                    [-0.45, -0.36],
                ],
                face: 'front',
            },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Place the sheet upright, colored side up. Fold the top edge down to the bottom edge.',
                he: 'הניחו את הדף לאורך, הצד הצבעוני למעלה. קפלו את הקצה העליון אל הקצה התחתון.',
            },
            tip: {
                en: 'edge to edge',
                he: 'קצה לקצה',
            },
            diagram: {
                scale: 137,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.65, -0.9],
                            [0.65, -0.9],
                            [0.65, 0.9],
                            [-0.65, 0.9],
                        ],
                        face: 'front',
                    },
                    { kind: 'valley', from: [-0.7, 0], to: [0.7, 0] },
                    {
                        kind: 'arrow',
                        from: [0, 0.819],
                        to: [0, -0.819],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold it in half from side to side, then open it again.',
                he: 'קפלו לחצי מצד לצד ופתחו שוב.',
            },
            tip: {
                en: 'this marks the middle',
                he: 'כך מסמנים את האמצע',
            },
            diagram: {
                scale: 248,
                origin: [200, 38],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.65, 0],
                            [0.65, -0.9],
                            [-0.65, -0.9],
                            [-0.65, 0],
                        ],
                        face: 'back',
                    },
                    { kind: 'valley', from: [0, 0.05], to: [0, -0.95] },
                    {
                        kind: 'arrow',
                        from: [-0.52, -0.5],
                        to: [0.52, -0.5],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both top corners down to the middle line.',
                he: 'קפלו את שתי הפינות העליונות כלפי מטה, אל קו האמצע.',
            },
            tip: {
                en: 'like a roof',
                he: 'כמו גג',
            },
            diagram: {
                scale: 248,
                origin: [200, 43],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.65, 0],
                            [0.65, -0.9],
                            [-0.65, -0.9],
                            [-0.65, 0],
                        ],
                        face: 'back',
                    },
                    { kind: 'crease', from: [0, -0.04], to: [0, -0.86] },
                    {
                        kind: 'valley',
                        from: [0.035, 0.035],
                        to: [-0.685, -0.685],
                    },
                    {
                        kind: 'arrow',
                        from: [-0.611, -0.039],
                        to: [-0.039, -0.611],
                        bend: 0.3,
                    },
                    {
                        kind: 'valley',
                        from: [-0.035, 0.035],
                        to: [0.685, -0.685],
                    },
                    {
                        kind: 'arrow',
                        from: [0.611, -0.039],
                        to: [0.039, -0.611],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the front strip up.',
                he: 'קפלו את הפס הקדמי כלפי מעלה.',
            },
            tip: {
                en: 'front layer only',
                he: 'רק השכבה הקדמית',
            },
            diagram: {
                scale: 248,
                origin: [200, 38],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.65, -0.65],
                            [0.65, -0.9],
                            [-0.65, -0.9],
                            [-0.65, -0.65],
                            [0, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.65],
                            [-0.65, -0.65],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.65, -0.65],
                            [0, -0.65],
                            [0, 0],
                        ],
                        face: 'backShade',
                    },
                    { kind: 'valley', from: [-0.7, -0.65], to: [0.7, -0.65] },
                    {
                        kind: 'arrow',
                        from: [0.082, -0.877],
                        to: [0.082, -0.423],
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
                scale: 233,
                origin: [200, 64],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.65, -0.9],
                            [0.65, -0.9],
                            [0.65, -0.65],
                            [0, 0],
                            [-0.65, -0.65],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.65, -0.65],
                            [-0.65, -0.65],
                            [0, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.65],
                            [-0.65, -0.65],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.65, -0.65],
                            [0, -0.65],
                            [0, 0],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.65, -0.65],
                            [0.65, -0.4],
                            [-0.65, -0.4],
                            [-0.65, -0.65],
                        ],
                        face: 'flap',
                    },
                    { kind: 'turnOver', at: [0, 0.16] },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the second strip up in the same way.',
                he: 'קפלו באותו אופן את הפס השני כלפי מעלה.',
            },
            tip: {
                en: 'now it is a hat',
                he: 'עכשיו זה כובע',
            },
            diagram: {
                scale: 233,
                origin: [200, 45],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.65, -0.65],
                            [-0.65, -0.4],
                            [0.65, -0.4],
                            [0.65, -0.65],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.65, -0.9],
                            [-0.65, -0.9],
                            [-0.65, -0.65],
                            [0, 0],
                            [0.65, -0.65],
                        ],
                        face: 'back',
                    },
                    { kind: 'valley', from: [-0.7, -0.65], to: [0.7, -0.65] },
                    {
                        kind: 'arrow',
                        from: [0.082, -0.878],
                        to: [0.082, -0.422],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Put your thumbs inside the hat and open it from below.',
                he: 'הכניסו את האגודלים לתוך הכובע ופתחו אותו מלמטה.',
            },
            tip: {
                en: 'bring the two ends together',
                he: 'מקרבים את שני הקצוות',
            },
            diagram: {
                scale: 233,
                origin: [200, 61],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.65, -0.65],
                            [0, 0],
                            [0.65, -0.65],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.65, -0.4],
                            [-0.65, -0.4],
                            [-0.65, -0.65],
                            [0.65, -0.65],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'arrow',
                        from: [-0.6, -0.72],
                        to: [-0.06, -0.72],
                        bend: -0.15,
                    },
                    {
                        kind: 'arrow',
                        from: [0.6, -0.72],
                        to: [0.06, -0.72],
                        bend: 0.15,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Halfway, it looks like this. Keep going until the two ends meet, and press flat into a square. Tuck one strip corner under the other.',
                he: 'באמצע התנועה זה נראה כך. המשיכו עד ששני הקצוות נפגשים, והשטיחו לריבוע. הכניסו פינת פס אחת מתחת לשנייה.',
            },
            tip: {
                en: 'hat turns into a square',
                he: 'הכובע הופך לריבוע',
            },
            diagram: {
                scale: 233,
                origin: [200, 51],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.357],
                            [0.175, -0.418],
                            [0.285, -0.641],
                            [0.288, -0.58],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.285, -0.852],
                            [-0.396, -0.629],
                            [0.177, -0.357],
                            [0.288, -0.58],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.285, -0.852],
                            [0.288, -0.58],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.288, -0.58],
                            [-0.285, -0.852],
                            [0, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.288, -0.58],
                            [0.285, -0.641],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.285, -0.641],
                            [0.288, -0.58],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.288, -0.58],
                            [0.285, -0.641],
                            [0, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.285, -0.852],
                            [0.288, -0.58],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.285, -0.641],
                            [-0.288, -0.476],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.285, -0.852],
                            [0, 0],
                            [-0.288, -0.476],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.396, -0.458],
                            [-0.177, -0.293],
                            [-0.288, -0.476],
                            [0.285, -0.641],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.293],
                            [-0.175, -0.669],
                            [-0.285, -0.852],
                            [-0.288, -0.476],
                        ],
                        face: 'backShade',
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the bottom corner up to the top, the front layer only.',
                he: 'קפלו את הפינה התחתונה אל הפינה העליונה, רק את השכבה הקדמית.',
            },
            tip: {
                en: 'corner to corner',
                he: 'פינה לפינה',
            },
            diagram: {
                scale: 233,
                origin: [200, 43],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.46, -0.46],
                            [0, -0.919],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.919],
                            [-0.46, -0.46],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.283, -0.283],
                            [-0.177, -0.742],
                            [0, -0.919],
                            [0.46, -0.46],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.742],
                            [-0.283, -0.283],
                            [-0.46, -0.46],
                            [0, -0.919],
                        ],
                        face: 'flap',
                    },
                    { kind: 'valley', from: [-0.51, -0.46], to: [0.51, -0.46] },
                    {
                        kind: 'arrow',
                        from: [0.028, -0.864],
                        to: [0.028, -0.055],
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
                scale: 229,
                origin: [200, 63],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.283, -0.283],
                            [0.177, -0.742],
                            [0, -0.919],
                            [-0.46, -0.46],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.919],
                            [-0.177, -0.742],
                            [0.283, -0.283],
                            [0.46, -0.46],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.919],
                            [0, 0],
                            [-0.46, -0.46],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.919],
                            [0.46, -0.46],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.177, -0.177],
                            [-0.106, -0.46],
                            [-0.46, -0.46],
                            [0, 0],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.106, -0.46],
                            [-0.177, -0.177],
                            [0, 0],
                            [0.46, -0.46],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.46],
                            [0, 0],
                            [-0.46, -0.46],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.46, -0.46],
                            [0, 0],
                            [0, -0.46],
                        ],
                        face: 'flap',
                    },
                    { kind: 'turnOver', at: [0, 0.16] },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the other bottom corner up to the top.',
                he: 'קפלו גם את הפינה התחתונה השנייה אל הפינה העליונה.',
            },
            tip: {
                en: 'a small hat again',
                he: 'שוב כובע, קטן יותר',
            },
            diagram: {
                scale: 229,
                origin: [200, 45],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.106, -0.46],
                            [0.177, -0.177],
                            [0, 0],
                            [-0.46, -0.46],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.177, -0.177],
                            [0.106, -0.46],
                            [0.46, -0.46],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.919],
                            [-0.46, -0.46],
                            [0, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.919],
                            [0, 0],
                            [0.46, -0.46],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.919],
                            [0.177, -0.742],
                            [-0.283, -0.283],
                            [-0.46, -0.46],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.283, -0.283],
                            [-0.177, -0.742],
                            [0, -0.919],
                            [0.46, -0.46],
                        ],
                        face: 'front',
                    },
                    { kind: 'valley', from: [-0.51, -0.46], to: [0.51, -0.46] },
                    {
                        kind: 'arrow',
                        from: [-0.028, -0.864],
                        to: [-0.028, -0.055],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Open the small hat from below in the same way.',
                he: 'פתחו באותו אופן את הכובע הקטן מלמטה.',
            },
            tip: {
                en: 'same move as before',
                he: 'אותה תנועה כמו קודם',
            },
            diagram: {
                scale: 229,
                origin: [200, 85],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.106, -0.46],
                            [-0.177, -0.177],
                            [0, 0],
                            [0.46, -0.46],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.177, -0.177],
                            [-0.106, -0.46],
                            [-0.46, -0.46],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0, -0.46],
                            [0.46, -0.46],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.46, -0.46],
                            [0, -0.46],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'arrow',
                        from: [-0.42, -0.54],
                        to: [-0.05, -0.54],
                        bend: -0.15,
                    },
                    {
                        kind: 'arrow',
                        from: [0.42, -0.54],
                        to: [0.05, -0.54],
                        bend: 0.15,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Bring the two ends together, and press flat into a smaller square.',
                he: 'הצמידו את שני הקצוות והשטיחו לריבוע קטן יותר.',
            },
            tip: {
                en: 'halfway there',
                he: 'באמצע הדרך',
            },
            diagram: {
                scale: 229,
                origin: [200, 81],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.202, -0.453],
                            [0, 0],
                            [-0.204, -0.41],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.202, -0.453],
                            [-0.204, -0.41],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.202, -0.453],
                            [0, 0],
                            [-0.204, -0.41],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.204, -0.41],
                            [0, 0],
                            [0.202, -0.603],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.157, -0.316],
                            [0.078, -0.232],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.203, -0.42],
                            [-0.157, -0.316],
                            [0, 0],
                            [-0.202, -0.453],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.157, -0.316],
                            [-0.11, -0.455],
                            [0.202, -0.603],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.078, -0.174],
                            [-0.157, -0.316],
                            [0, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.11, -0.455],
                            [0.124, -0.371],
                            [0.202, -0.603],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.124, -0.279],
                            [-0.203, -0.42],
                            [-0.202, -0.453],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.204, -0.41],
                            [0.202, -0.603],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.202, -0.453],
                            [-0.204, -0.41],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.202, -0.453],
                            [0, 0],
                            [-0.204, -0.41],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.202, -0.453],
                            [-0.204, -0.41],
                            [0, 0],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.202, -0.453],
                            [0, 0],
                            [0.204, -0.336],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.202, -0.453],
                            [0.204, -0.336],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.202, -0.453],
                            [0, 0],
                            [0.204, -0.336],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.204, -0.336],
                            [0, 0],
                            [0.202, -0.603],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.11, -0.363],
                            [-0.124, -0.279],
                            [-0.202, -0.453],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.124, -0.371],
                            [0.203, -0.398],
                            [0.202, -0.603],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.203, -0.398],
                            [0.157, -0.259],
                            [0, 0],
                            [0.202, -0.603],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.157, -0.259],
                            [-0.078, -0.174],
                            [0, 0],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.078, -0.232],
                            [0.157, -0.259],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.157, -0.259],
                            [0.11, -0.363],
                            [-0.202, -0.453],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.204, -0.336],
                            [0.202, -0.603],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.202, -0.453],
                            [0.204, -0.336],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.202, -0.453],
                            [0, 0],
                            [0.204, -0.336],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.202, -0.453],
                            [0.204, -0.336],
                        ],
                        face: 'flap',
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Hold the two loose points at the top and slowly pull them apart.',
                he: 'תפסו את שני הקצוות החופשיים למעלה ומשכו אותם לאט לצדדים.',
            },
            tip: {
                en: 'the boat appears!',
                he: 'הסירה מופיעה!',
            },
            diagram: {
                scale: 229,
                origin: [200, 76],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.325, -0.325],
                            [0, 0],
                            [0, -0.65],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.325, -0.325],
                            [0, -0.65],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'arrow',
                        from: [-0.05, -0.06],
                        to: [-0.52, -0.06],
                        bend: 0.15,
                    },
                    {
                        kind: 'arrow',
                        from: [0.05, -0.06],
                        to: [0.52, -0.06],
                        bend: -0.15,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Press the bottom flat and open the boat a little so it stands.',
                he: 'הצמידו את התחתית ופתחו מעט את הסירה כדי שתעמוד.',
            },
            tip: {
                en: 'bon voyage!',
                he: 'הפלגה נעימה!',
            },
            diagram: {
                scale: 217,
                origin: [200, 161],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.8, 0.12],
                            [0, -0.06],
                            [0.8, 0.12],
                            [0, 0.04],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.36, -0.05],
                            [0, 0.46],
                            [0.36, -0.05],
                            [0, -0.3],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.8, 0.12],
                            [0, -0.06],
                            [0.8, 0.12],
                            [0.45, -0.36],
                            [-0.45, -0.36],
                        ],
                        face: 'front',
                    },
                ],
            },
        },
    ],
};
