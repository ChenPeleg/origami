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
    paperColor: '#3B82B8',
    flapColor: '#2E6C9C',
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
                en: 'Fold both top corners down so they meet in the middle.',
                he: 'קפלו את שתי הפינות העליונות כלפי מטה, כך שייפגשו באמצע.',
            },
            tip: {
                en: 'like a roof',
                he: 'כמו גג',
            },
            diagram: {
                scale: 253,
                origin: [200, 41],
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
                en: 'Fold the front strip up. Fold the other strip up behind.',
                he: 'קפלו את הפס הקדמי כלפי מעלה. קפלו את הפס השני כלפי מעלה, לאחור.',
            },
            tip: {
                en: 'now it is a hat',
                he: 'עכשיו זה כובע',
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
                en: 'Open the hat from below. Bring its left and right ends together and press flat into a square. Tuck one strip corner under the other.',
                he: 'פתחו את הכובע מלמטה. הצמידו את הקצה השמאלי לקצה הימני והשטיחו לריבוע. הכניסו פינת פס אחת מתחת לשנייה.',
            },
            tip: {
                en: 'hat turns into a square',
                he: 'הכובע הופך לריבוע',
            },
            diagram: {
                scale: 248,
                origin: [200, 56],
                shapes: [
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
                en: 'Fold the bottom corner up to the top, the front layer only. Do the same behind.',
                he: 'קפלו את הפינה התחתונה אל הפינה העליונה, רק את השכבה הקדמית. חזרו על כך מאחור.',
            },
            tip: {
                en: 'a small hat again',
                he: 'שוב כובע, קטן יותר',
            },
            diagram: {
                scale: 248,
                origin: [200, 36],
                shapes: [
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
                            [0.283, -0.283],
                            [-0.177, -0.742],
                            [0, -0.919],
                            [0.46, -0.46],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.919],
                            [-0.46, -0.46],
                            [0, 0],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -0.919],
                            [0.177, -0.742],
                            [-0.283, -0.283],
                            [-0.46, -0.46],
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
                en: 'Open it from below again, bring the ends together and press flat into a smaller square.',
                he: 'פתחו שוב מלמטה, הצמידו את הקצוות והשטיחו לריבוע קטן יותר.',
            },
            tip: {
                en: 'same move as before',
                he: 'אותה תנועה כמו קודם',
            },
            diagram: {
                scale: 248,
                origin: [200, 80],
                shapes: [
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
                            [-0.46, -0.46],
                            [0, -0.46],
                        ],
                        face: 'flap',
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
                            [0, 0],
                            [0, -0.46],
                            [0.46, -0.46],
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
                en: 'Hold the two loose points at the top and slowly pull them apart.',
                he: 'תפסו את שני הקצוות החופשיים למעלה ומשכו אותם לאט לצדדים.',
            },
            tip: {
                en: 'the boat appears!',
                he: 'הסירה מופיעה!',
            },
            diagram: {
                scale: 248,
                origin: [200, 69],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.325, -0.325],
                            [0, 0],
                            [0, -0.65],
                        ],
                        face: 'flap',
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
