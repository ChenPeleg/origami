// Made by scripts/guides/build.mjs from models/car.mjs; edit that file instead.
import type { Guide } from '../../models/Guide';

export const car: Guide = {
    id: 'car',
    name: {
        en: 'Car',
        he: 'מכונית',
    },
    description: {
        en: 'A flat car with a sloped front and back window. Draw the wheels and doors.',
        he: 'מכונית שטוחה עם חלון קדמי וחלון אחורי משופעים. ציירו גלגלים ודלתות.',
    },
    coverAlt: {
        en: 'A folded paper car seen from the side, with a raised cabin in the middle.',
        he: 'מכונית מנייר מקופל במבט מהצד, עם תא נוסעים מוגבה באמצע.',
    },
    level: 1,
    sheets: 1,
    minutes: 8,
    tape: 'stripes',
    paperColor: '#9DBE6E',
    flapColor: '#86A958',
    requirementKeys: [
        'ציוד_דף_מרובע',
        'ציוד_שולחן',
        'ציוד_עט',
    ],
    cover: {
        scale: 246,
        origin: [200, 100],
        shapes: [
            { kind: 'poly', points: [[0.707, -0.277], [0.707, -0.23], [0.607, -0.113], [0.3, 0], [-0.3, 0], [-0.607, -0.113], [-0.707, -0.23], [-0.707, -0.277], [-0.634, -0.35], [0.634, -0.35]], face: 'front' },
            { kind: 'poly', points: [[-0.577, -0.407], [0.577, -0.407], [0.707, -0.277], [0.707, -0.23], [0.681, -0.2], [-0.681, -0.2], [-0.707, -0.23], [-0.707, -0.277]], face: 'front' },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Place the paper colored side up. Fold the top half behind.',
                he: 'הניחו את הנייר כשהצד הצבעוני למעלה. קפלו את החצי העליון לאחור.',
            },
            tip: {
                en: 'a long strip',
                he: 'פס ארוך',
            },
            diagram: {
                scale: 175,
                origin: [200, 150],
                shapes: [
                    { kind: 'poly', points: [[-0.707, -0.707], [0.707, -0.707], [0.707, 0.707], [-0.707, 0.707]], face: 'front' },
                    { kind: 'mountain', from: [-0.757, 0], to: [0.757, 0] },
                    { kind: 'arrowBehind', from: [0.041, 0.643], to: [0.041, -0.643], bend: 0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Make a zigzag across the strip: fold the bottom edge up, then fold it back down a little higher. All layers together.',
                he: 'עשו זיגזג לרוחב הפס: קפלו את הקצה התחתון כלפי מעלה, ואז החזירו אותו כלפי מטה מעט גבוה יותר. כל השכבות יחד.',
            },
            tip: {
                en: 'the car gets lower',
                he: 'המכונית נעשית נמוכה יותר',
            },
            diagram: {
                scale: 175,
                origin: [200, 88],
                shapes: [
                    { kind: 'poly', points: [[-0.707, -0.707], [0.707, -0.707], [0.707, 0], [-0.707, 0]], face: 'front' },
                    { kind: 'valley', from: [-0.757, -0.35], to: [0.757, -0.35] },
                    { kind: 'arrow', from: [0.041, -0.675], to: [0.05, -0.023], bend: 0.4 },
                    { kind: 'mountain', from: [-0.757, -0.2], to: [0.757, -0.2] },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold both top corners down along slanted lines, press hard, and open them again.',
                he: 'קפלו את שתי הפינות העליונות כלפי מטה לאורך קווים משופעים, הדקו היטב ופתחו שוב.',
            },
            tip: {
                en: 'these will be the windows',
                he: 'אלה יהיו החלונות',
            },
            diagram: {
                scale: 175,
                origin: [200, 116],
                shapes: [
                    { kind: 'poly', points: [[0.707, -0.35], [0.707, 0], [-0.707, 0], [-0.707, -0.35]], face: 'front' },
                    { kind: 'poly', points: [[-0.707, -0.407], [0.707, -0.407], [0.707, -0.2], [-0.707, -0.2]], face: 'front' },
                    { kind: 'valley', from: [-0.253, 0.017], to: [-0.754, -0.167] },
                    { kind: 'arrow', from: [-0.683, -0.009], to: [-0.597, -0.241], bend: -0.4 },
                    { kind: 'valley', from: [0.253, 0.017], to: [0.754, -0.167] },
                    { kind: 'arrow', from: [0.683, -0.009], to: [0.597, -0.241], bend: 0.4 },
                ],
            },
        },
        {
            instruction: {
                en: 'Open the layers of the right corner a little, and push the corner down between them along the crease. Halfway, it looks like this. Press flat.',
                he: 'פתחו מעט את השכבות של הפינה הימנית, ודחפו את הפינה כלפי מטה ביניהן, לאורך הקו. באמצע הקיפול זה נראה כך. השטיחו.',
            },
            tip: {
                en: 'an inside reverse fold',
                he: 'קיפול הפוך פנימי',
            },
            diagram: {
                scale: 175,
                origin: [200, 116],
                shapes: [
                    { kind: 'poly', points: [[0.713, -0.12], [0.752, -0.141], [-0.614, 0.069], [-0.683, 0.105], [0.29, -0.045]], face: 'back' },
                    { kind: 'poly', points: [[0.752, -0.141], [0.723, -0.125], [-0.643, 0.085], [-0.614, 0.069]], face: 'front' },
                    { kind: 'poly', points: [[0.723, -0.125], [0.764, -0.147], [-0.602, 0.063], [-0.643, 0.085]], face: 'back' },
                    { kind: 'poly', points: [[0.641, -0.248], [0.713, -0.12], [0.29, -0.045]], face: 'flap' },
                    { kind: 'poly', points: [[0.653, -0.248], [0.641, -0.248], [0.29, -0.045]], face: 'backShade' },
                    { kind: 'poly', points: [[0.614, -0.438], [0.653, -0.248], [0.29, -0.045], [-0.683, 0.105], [-0.752, -0.228]], face: 'front' },
                    { kind: 'poly', points: [[0.643, -0.295], [0.614, -0.438], [-0.752, -0.228], [-0.723, -0.085]], face: 'back' },
                    { kind: 'poly', points: [[-0.764, -0.282], [0.602, -0.492], [0.643, -0.295], [-0.723, -0.085]], face: 'front' },
                ],
            },
        },
        {
            instruction: {
                en: 'Push the left corner in between the layers in the same way.',
                he: 'דחפו באותו אופן את הפינה השמאלית פנימה, בין השכבות.',
            },
            tip: {
                en: 'the car has a roof now',
                he: 'עכשיו למכונית יש גג',
            },
            diagram: {
                scale: 175,
                origin: [204, 116],
                shapes: [
                    { kind: 'poly', points: [[0.707, -0.35], [0.707, -0.15], [0.3, 0], [-0.707, 0], [-0.707, -0.35]], face: 'front' },
                    { kind: 'poly', points: [[-0.707, -0.407], [0.707, -0.407], [0.707, -0.2], [-0.707, -0.2]], face: 'front' },
                    { kind: 'valley', from: [-0.253, 0.017], to: [-0.754, -0.167] },
                    { kind: 'arrow', from: [-0.683, -0.009], to: [-0.597, -0.241], bend: -0.4 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the small corners at the front and back of the car behind.',
                he: 'קפלו לאחור את הפינות הקטנות בחזית המכונית ובגבה.',
            },
            tip: {
                en: 'round the hood',
                he: 'מעגלים את מכסה המנוע',
            },
            diagram: {
                scale: 175,
                origin: [200, 114],
                shapes: [
                    { kind: 'poly', points: [[0.707, -0.35], [0.707, -0.15], [0.3, 0], [-0.3, 0], [-0.707, -0.15], [-0.707, -0.35]], face: 'front' },
                    { kind: 'poly', points: [[-0.707, -0.407], [0.707, -0.407], [0.707, -0.2], [-0.707, -0.2]], face: 'front' },
                    { kind: 'mountain', from: [-0.575, -0.075], to: [-0.74, -0.268] },
                    { kind: 'arrowBehind', from: [-0.701, -0.153], to: [-0.632, -0.212], bend: -0.5 },
                    { kind: 'mountain', from: [0.575, -0.075], to: [0.74, -0.268] },
                    { kind: 'arrowBehind', from: [0.701, -0.153], to: [0.632, -0.212], bend: 0.5 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the two bottom corners behind.',
                he: 'קפלו לאחור את שתי הפינות התחתונות.',
            },
            tip: {
                en: 'round bumpers',
                he: 'פגושים עגולים',
            },
            diagram: {
                scale: 175,
                origin: [200, 111],
                shapes: [
                    { kind: 'poly', points: [[0.707, -0.35], [0.707, -0.23], [0.607, -0.113], [0.3, 0], [-0.3, 0], [-0.607, -0.113], [-0.707, -0.23], [-0.707, -0.35]], face: 'front' },
                    { kind: 'poly', points: [[-0.707, -0.407], [0.707, -0.407], [0.707, -0.23], [0.681, -0.2], [-0.681, -0.2], [-0.707, -0.23]], face: 'front' },
                    { kind: 'mountain', from: [-0.542, -0.442], to: [-0.742, -0.242] },
                    { kind: 'arrowBehind', from: [-0.703, -0.392], to: [-0.592, -0.281], bend: 0.5 },
                    { kind: 'mountain', from: [0.542, -0.442], to: [0.742, -0.242] },
                    { kind: 'arrowBehind', from: [0.703, -0.392], to: [0.592, -0.281], bend: -0.5 },
                ],
            },
        },
        {
            instruction: {
                en: 'Draw two wheels, the doors and the lights.',
                he: 'ציירו שני גלגלים, דלתות ופנסים.',
            },
            tip: {
                en: 'beep beep!',
                he: 'טוט טוט!',
            },
            diagram: {
                scale: 246,
                origin: [200, 100],
                shapes: [
                    { kind: 'poly', points: [[0.707, -0.277], [0.707, -0.23], [0.607, -0.113], [0.3, 0], [-0.3, 0], [-0.607, -0.113], [-0.707, -0.23], [-0.707, -0.277], [-0.634, -0.35], [0.634, -0.35]], face: 'front' },
                    { kind: 'poly', points: [[-0.577, -0.407], [0.577, -0.407], [0.707, -0.277], [0.707, -0.23], [0.681, -0.2], [-0.681, -0.2], [-0.707, -0.23], [-0.707, -0.277]], face: 'front' },
                ],
            },
        },
    ],
};
