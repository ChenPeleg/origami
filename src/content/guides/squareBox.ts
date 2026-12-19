// Generated fold geometry: each drawing is computed from the folds before it.
import type { Guide } from '../../models/Guide';
import { blintzBase } from '../basics/blintzBase';
import { stepsOfBase } from '../basics/stepsOfBase';

export const squareBox: Guide = {
    id: 'square-box',
    name: {
        en: 'Square Box',
        he: 'קופסה מרובעת',
    },
    description: {
        en: 'A strong little box. Make a second one from a slightly bigger sheet, and you have a lid.',
        he: 'קופסה קטנה וחזקה. הכינו עוד אחת מדף קצת יותר גדול, ויש לכם מכסה.',
    },
    coverAlt: {
        en: 'An open square paper box with low walls.',
        he: 'קופסת נייר מרובעת ופתוחה עם דפנות נמוכות.',
    },
    level: 2,
    sheets: 1,
    minutes: 8,
    tape: 'bands',
    paperColor: '#86ADD0',
    flapColor: '#6C98C0',
    requirementKeys: ['ציוד_דף_מרובע', 'ציוד_שולחן'],
    cover: {
        scale: 260,
        origin: [200, 174],
        shapes: [
            {
                kind: 'poly',
                points: [
                    [-0.127, -0.221],
                    [0.33, -0.085],
                    [0.127, 0.221],
                    [-0.33, 0.085],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [-0.33, 0.085],
                    [0.127, 0.221],
                    [0, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [0.33, -0.085],
                    [0.127, 0.221],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [0, 0],
                    [-0.127, -0.221],
                    [-0.33, 0.085],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.127, -0.221],
                    [0.33, -0.085],
                    [0, 0],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.33, 0.085],
                    [0.127, 0.221],
                    [0.127, 0.407],
                    [-0.33, 0.271],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [-0.33, 0.271],
                    [0.127, 0.407],
                    [0.127, 0.221],
                    [-0.33, 0.085],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [0.33, -0.085],
                    [0.33, 0.101],
                    [0.127, 0.407],
                    [0.127, 0.221],
                ],
                face: 'back',
            },
            {
                kind: 'poly',
                points: [
                    [0.33, -0.085],
                    [0.33, 0.101],
                    [0.127, 0.407],
                    [0.127, 0.221],
                ],
                face: 'flap',
            },
            {
                kind: 'poly',
                points: [
                    [-0.127, -0.221],
                    [-0.127, -0.035],
                    [-0.33, 0.271],
                    [-0.33, 0.085],
                ],
                face: 'backShade',
            },
            {
                kind: 'poly',
                points: [
                    [-0.127, -0.221],
                    [-0.127, -0.035],
                    [-0.33, 0.271],
                    [-0.33, 0.085],
                ],
                face: 'front',
            },
            {
                kind: 'poly',
                points: [
                    [-0.127, -0.035],
                    [0.33, 0.101],
                    [0.33, -0.085],
                    [-0.127, -0.221],
                ],
                face: 'backShade',
            },
            {
                kind: 'poly',
                points: [
                    [-0.127, -0.221],
                    [0.33, -0.085],
                    [0.33, 0.101],
                    [-0.127, -0.035],
                ],
                face: 'front',
            },
        ],
    },
    steps: [
        ...stepsOfBase(blintzBase),
        {
            instruction: {
                en: 'Turn the paper a little, so that a straight edge faces you. The flaps stay on top.',
                he: 'סובבו מעט את הנייר, כך שצלע ישרה תפנה אליכם. הדשים נשארים למעלה.',
            },
            tip: {
                en: 'now it is a square',
                he: 'עכשיו זה ריבוע',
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
                        kind: 'arrow',
                        from: [0.62, 0.3],
                        to: [0.3, 0.62],
                        bend: -0.25,
                    },
                    {
                        kind: 'arrow',
                        from: [-0.62, -0.3],
                        to: [-0.3, -0.62],
                        bend: -0.25,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the left and right edges to the middle, press hard, and open them again.',
                he: 'קפלו את הקצה השמאלי ואת הקצה הימני אל האמצע, הדקו חזק ופתחו שוב.',
            },
            tip: {
                en: 'two walls',
                he: 'שתי דפנות',
            },
            diagram: {
                scale: 167,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.5, -0.5],
                            [0.5, 0.5],
                            [-0.5, 0.5],
                            [-0.5, -0.5],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.5, 0.5],
                            [0, 0],
                            [-0.5, 0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.5, 0.5],
                            [0, 0],
                            [-0.5, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.5, -0.5],
                            [-0.5, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.5, -0.5],
                            [0, 0],
                            [0.5, 0.5],
                        ],
                        face: 'flap',
                    },
                    { kind: 'valley', from: [-0.25, -0.55], to: [-0.25, 0.55] },
                    {
                        kind: 'arrow',
                        from: [-0.46, 0.08],
                        to: [-0.03, 0.08],
                        bend: 0.3,
                    },
                    { kind: 'valley', from: [0.25, -0.55], to: [0.25, 0.55] },
                    {
                        kind: 'arrow',
                        from: [0.46, 0.08],
                        to: [0.03, 0.08],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the top and bottom edges to the middle, press hard, and open them again.',
                he: 'קפלו את הקצה העליון ואת הקצה התחתון אל האמצע, הדקו חזק ופתחו שוב.',
            },
            tip: {
                en: 'two more walls',
                he: 'עוד שתי דפנות',
            },
            diagram: {
                scale: 247,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.5, -0.5],
                            [0.5, 0.5],
                            [-0.5, 0.5],
                            [-0.5, -0.5],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.5, 0.5],
                            [0, 0],
                            [-0.5, 0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.5, 0.5],
                            [0, 0],
                            [-0.5, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.5, -0.5],
                            [-0.5, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.5, -0.5],
                            [0, 0],
                            [0.5, 0.5],
                        ],
                        face: 'flap',
                    },
                    { kind: 'crease', from: [0, 0.46], to: [0, -0.46] },
                    { kind: 'crease', from: [-0.25, 0.46], to: [-0.25, -0.46] },
                    { kind: 'crease', from: [0.46, 0], to: [-0.46, 0] },
                    { kind: 'crease', from: [0.25, -0.46], to: [0.25, 0.46] },
                    { kind: 'valley', from: [-0.55, 0.25], to: [0.55, 0.25] },
                    {
                        kind: 'arrow',
                        from: [0.08, 0.46],
                        to: [0.08, 0.03],
                        bend: 0.3,
                    },
                    { kind: 'valley', from: [-0.55, -0.25], to: [0.55, -0.25] },
                    {
                        kind: 'arrow',
                        from: [0.08, -0.46],
                        to: [0.08, -0.03],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Open the top and bottom flaps all the way.',
                he: 'פתחו עד הסוף את הדש העליון ואת הדש התחתון.',
            },
            tip: {
                en: 'the side flaps stay in',
                he: 'הדשים בצדדים נשארים בפנים',
            },
            diagram: {
                scale: 145,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.5, -0.5],
                            [0.5, 0.5],
                            [-0.5, 0.5],
                            [-0.5, -0.5],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.5, 0.5],
                            [0, 0],
                            [-0.5, 0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.5, 0.5],
                            [0, 0],
                            [-0.5, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.5, -0.5],
                            [-0.5, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.5, -0.5],
                            [0, 0],
                            [0.5, 0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'arrow',
                        from: [0.02, 0.06],
                        to: [0.02, 0.85],
                        bend: -0.2,
                    },
                    {
                        kind: 'arrow',
                        from: [0.02, -0.06],
                        to: [0.02, -0.85],
                        bend: 0.2,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both long sides up along your creases, so they stand.',
                he: 'קפלו את שני הצדדים הארוכים כלפי מעלה לאורך הקווים, כך שיעמדו.',
            },
            tip: {
                en: 'straight up, not flat',
                he: 'לעמוד, לא לשכב',
            },
            diagram: {
                scale: 123,
                origin: [200, 150],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [0.5, 0.5],
                            [0, 1],
                            [-0.5, 0.5],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, -1],
                            [0.5, -0.5],
                            [-0.5, -0.5],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.5, -0.5],
                            [0.5, 0.5],
                            [-0.5, 0.5],
                            [-0.5, -0.5],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.5, 0.5],
                            [0, 0],
                            [-0.5, -0.5],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.5, -0.5],
                            [0, 0],
                            [0.5, 0.5],
                        ],
                        face: 'flap',
                    },
                    { kind: 'valley', from: [-0.25, -0.79], to: [-0.25, 0.79] },
                    {
                        kind: 'arrow',
                        from: [-0.46, 0.02],
                        to: [-0.17, 0.02],
                        bend: 0.45,
                    },
                    { kind: 'valley', from: [0.25, -0.79], to: [0.25, 0.79] },
                    {
                        kind: 'arrow',
                        from: [0.46, 0.02],
                        to: [0.17, 0.02],
                        bend: -0.45,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'It looks like this. Lift the far end, and push its two corners in.',
                he: 'זה נראה כך. הרימו את הקצה הרחוק ודחפו פנימה את שתי הפינות שלו.',
            },
            tip: {
                en: 'hold the two walls',
                he: 'להחזיק את שתי הדפנות',
            },
            diagram: {
                scale: 192,
                origin: [200, 156],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.33, 0.085],
                            [0.127, 0.221],
                            [-0.077, 0.527],
                            [-0.407, 0.611],
                            [-0.533, 0.39],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.127, -0.221],
                            [0.33, -0.085],
                            [0.127, 0.221],
                            [-0.33, 0.085],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.127, -0.221],
                            [0.33, -0.085],
                            [0.533, -0.39],
                            [0.407, -0.611],
                            [0.077, -0.527],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.33, -0.085],
                            [0.127, 0.221],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.127, -0.221],
                            [-0.33, 0.085],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.533, -0.39],
                            [0.432, -0.052],
                            [0.025, 0.559],
                            [-0.077, 0.527],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.33, -0.085],
                            [0.432, -0.052],
                            [0.025, 0.559],
                            [0.127, 0.221],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.127, -0.221],
                            [-0.025, -0.188],
                            [-0.432, 0.423],
                            [-0.33, 0.085],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.077, -0.527],
                            [-0.025, -0.188],
                            [-0.432, 0.423],
                            [-0.533, 0.39],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'arrow',
                        from: [-0.366, 0.55],
                        to: [-0.203, 0.677],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Halfway, it looks like this. Fold the tip over the wall and down into the box, until it touches the center.',
                he: 'באמצע הקיפול זה נראה כך. קפלו את הקצה מעל הדופן ולתוך הקופסה, עד שייגע במרכז.',
            },
            tip: {
                en: 'it locks the corners',
                he: 'הוא נועל את הפינות',
            },
            diagram: {
                scale: 167,
                origin: [192, 171],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.127, -0.221],
                            [0.33, -0.085],
                            [0.127, 0.221],
                            [-0.33, 0.085],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.127, -0.221],
                            [0.33, -0.085],
                            [0.533, -0.39],
                            [0.407, -0.611],
                            [0.077, -0.527],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.33, -0.085],
                            [0.127, 0.221],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.127, -0.221],
                            [-0.33, 0.085],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.127, 0.221],
                            [0.073, 0.459],
                            [-0.121, 0.385],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.33, 0.085],
                            [0.127, 0.221],
                            [0.073, 0.459],
                            [-0.384, 0.323],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.073, 0.459],
                            [-0.121, 0.385],
                            [0.019, 0.698],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.127, 0.221],
                            [0.127, 0.407],
                            [-0.121, 0.385],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.384, 0.323],
                            [0.073, 0.459],
                            [0.019, 0.698],
                            [-0.263, 0.868],
                            [-0.438, 0.562],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.33, 0.085],
                            [-0.384, 0.323],
                            [-0.14, 0.38],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.384, 0.323],
                            [-0.14, 0.38],
                            [-0.438, 0.562],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.33, 0.085],
                            [-0.33, 0.271],
                            [-0.14, 0.38],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.533, -0.39],
                            [0.432, -0.052],
                            [0.127, 0.407],
                            [0.127, 0.221],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.33, -0.085],
                            [0.432, -0.052],
                            [0.127, 0.407],
                            [0.127, 0.221],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.127, -0.221],
                            [-0.025, -0.188],
                            [-0.33, 0.271],
                            [-0.33, 0.085],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.077, -0.527],
                            [-0.025, -0.188],
                            [-0.33, 0.271],
                            [-0.33, 0.085],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'arrow',
                        from: [-0.163, 0.616],
                        to: [-0.016, 0.039],
                        bend: 0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'One end is done. Lift the near end in the same way, and push its corners in.',
                he: 'צד אחד מוכן. הרימו באותו אופן את הקצה הקרוב ודחפו פנימה את הפינות שלו.',
            },
            tip: {
                en: 'same move as before',
                he: 'אותה תנועה כמו קודם',
            },
            diagram: {
                scale: 243,
                origin: [175, 125],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.127, -0.221],
                            [0.33, -0.085],
                            [0.127, 0.221],
                            [-0.33, 0.085],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.127, -0.221],
                            [0.33, -0.085],
                            [0.533, -0.39],
                            [0.407, -0.611],
                            [0.077, -0.527],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.33, 0.085],
                            [0.127, 0.221],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.33, -0.085],
                            [0.127, 0.221],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.127, -0.221],
                            [-0.33, 0.085],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.33, 0.085],
                            [0.127, 0.221],
                            [0.127, 0.407],
                            [-0.33, 0.271],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.33, 0.271],
                            [0.127, 0.407],
                            [0.127, 0.221],
                            [-0.33, 0.085],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.533, -0.39],
                            [0.432, -0.052],
                            [0.127, 0.407],
                            [0.127, 0.221],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.33, -0.085],
                            [0.432, -0.052],
                            [0.127, 0.407],
                            [0.127, 0.221],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.127, -0.221],
                            [-0.025, -0.188],
                            [-0.33, 0.271],
                            [-0.33, 0.085],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.077, -0.527],
                            [-0.025, -0.188],
                            [-0.33, 0.271],
                            [-0.33, 0.085],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'arrow',
                        from: [0.366, -0.55],
                        to: [0.203, 0.066],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold this tip over the wall and down to the center too.',
                he: 'קפלו גם את הקצה הזה מעל הדופן ועד המרכז.',
            },
            tip: {
                en: 'press the corners',
                he: 'להדק את הפינות',
            },
            diagram: {
                scale: 243,
                origin: [187, 173],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.127, -0.221],
                            [0.33, -0.085],
                            [0.127, 0.221],
                            [-0.33, 0.085],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.33, 0.085],
                            [0.127, 0.221],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.33, -0.085],
                            [0.127, 0.221],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.127, -0.221],
                            [-0.33, 0.085],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.33, 0.085],
                            [0.127, 0.221],
                            [0.127, 0.407],
                            [-0.33, 0.271],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.33, 0.271],
                            [0.127, 0.407],
                            [0.127, 0.221],
                            [-0.33, 0.085],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.33, -0.085],
                            [0.33, 0.101],
                            [0.127, 0.407],
                            [0.127, 0.221],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.33, -0.085],
                            [0.33, 0.101],
                            [0.127, 0.407],
                            [0.127, 0.221],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.127, -0.221],
                            [-0.127, -0.035],
                            [-0.33, 0.271],
                            [-0.33, 0.085],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.127, -0.221],
                            [-0.127, -0.035],
                            [-0.33, 0.271],
                            [-0.33, 0.085],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.33, -0.085],
                            [0.33, 0.101],
                            [0.14, -0.008],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.33, -0.085],
                            [0.384, -0.008],
                            [0.14, -0.008],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.127, -0.221],
                            [0.33, -0.085],
                            [0.384, -0.008],
                            [-0.073, -0.144],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.127, -0.221],
                            [-0.127, -0.035],
                            [0.121, -0.014],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.127, -0.221],
                            [-0.073, -0.144],
                            [0.121, -0.014],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.384, -0.008],
                            [0.14, -0.008],
                            [0.438, 0.068],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.073, -0.144],
                            [0.121, -0.014],
                            [-0.019, -0.068],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.073, -0.144],
                            [0.384, -0.008],
                            [0.438, 0.068],
                            [0.263, 0.077],
                            [-0.019, -0.068],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'arrow',
                        from: [0.163, 0.112],
                        to: [0.016, -0.01],
                        bend: -0.3,
                    },
                ],
            },
        },
        {
            instruction: {
                en: 'Pinch the edges so the box is straight. All four tips meet in the middle.',
                he: 'הדקו את השוליים כדי שהקופסה תהיה ישרה. ארבעת הקצוות נפגשים באמצע.',
            },
            tip: {
                en: 'what goes inside?',
                he: 'מה נשים בפנים?',
            },
            diagram: {
                scale: 260,
                origin: [200, 174],
                shapes: [
                    {
                        kind: 'poly',
                        points: [
                            [-0.127, -0.221],
                            [0.33, -0.085],
                            [0.127, 0.221],
                            [-0.33, 0.085],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.33, 0.085],
                            [0.127, 0.221],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [0.33, -0.085],
                            [0.127, 0.221],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0, 0],
                            [-0.127, -0.221],
                            [-0.33, 0.085],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.127, -0.221],
                            [0.33, -0.085],
                            [0, 0],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.33, 0.085],
                            [0.127, 0.221],
                            [0.127, 0.407],
                            [-0.33, 0.271],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.33, 0.271],
                            [0.127, 0.407],
                            [0.127, 0.221],
                            [-0.33, 0.085],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.33, -0.085],
                            [0.33, 0.101],
                            [0.127, 0.407],
                            [0.127, 0.221],
                        ],
                        face: 'back',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [0.33, -0.085],
                            [0.33, 0.101],
                            [0.127, 0.407],
                            [0.127, 0.221],
                        ],
                        face: 'flap',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.127, -0.221],
                            [-0.127, -0.035],
                            [-0.33, 0.271],
                            [-0.33, 0.085],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.127, -0.221],
                            [-0.127, -0.035],
                            [-0.33, 0.271],
                            [-0.33, 0.085],
                        ],
                        face: 'front',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.127, -0.035],
                            [0.33, 0.101],
                            [0.33, -0.085],
                            [-0.127, -0.221],
                        ],
                        face: 'backShade',
                    },
                    {
                        kind: 'poly',
                        points: [
                            [-0.127, -0.221],
                            [0.33, -0.085],
                            [0.33, 0.101],
                            [-0.127, -0.035],
                        ],
                        face: 'front',
                    },
                ],
            },
        },
    ],
};
