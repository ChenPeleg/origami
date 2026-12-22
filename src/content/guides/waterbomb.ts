// Made by scripts/guides/build.mjs from models/waterbomb.mjs; edit that file instead.
import type { Guide } from '../../models/Guide';
import { waterbombBase } from '../basics/waterbombBase';
import { stepsOfBase } from '../basics/stepsOfBase';

export const waterbomb: Guide = {
    id: 'waterbomb',
    name: {
        en: 'Waterbomb Balloon',
        he: 'בלון פצצת מים',
    },
    description: {
        en: 'A paper balloon you blow up through a little hole.',
        he: 'בלון נייר שמנפחים דרך חור קטן.',
    },
    coverAlt: {
        en: 'A paper cube puffed up with air.',
        he: 'קובייה מנייר מנופחת באוויר.',
    },
    level: 2,
    sheets: 1,
    minutes: 10,
    tape: 'stripes',
    paperColor: '#8DB8D8',
    flapColor: '#72A4CB',
    requirementKeys: [
        'ציוד_דף_מרובע',
        'ציוד_שולחן',
    ],
    cover: {
        scale: 260,
        origin: [200, 150],
        shapes: [
            { kind: 'poly', points: [[-0.239, -0.191], [0.073, -0.259], [0.073, 0.064], [-0.239, 0.132]], face: 'front' },
            { kind: 'poly', points: [[0.073, -0.259], [0.239, -0.132], [0.239, 0.191], [0.073, 0.064]], face: 'flap' },
            { kind: 'poly', points: [[-0.239, 0.132], [0.073, 0.064], [0.239, 0.191], [-0.073, 0.259]], face: 'front' },
        ],
    },
    steps: [
        ...stepsOfBase(waterbombBase),
        {
            instruction: {
                en: 'Fold the bottom corners of the front layer up to the top point.',
                he: 'קפלו את הפינות התחתונות של השכבה הקדמית כלפי מעלה, אל הקצה העליון.',
            },
            tip: {
                en: 'a square on its corner',
                he: 'ריבוע על הפינה שלו',
            },
            diagram: {
                scale: 246,
                origin: [200, 59],
                shapes: [
                    { kind: 'poly', points: [[0.707, -0.707], [-0.707, -0.707], [0, 0]], face: 'front' },
                    { kind: 'valley', from: [-0.035, -0.742], to: [0.389, -0.318] },
                    { kind: 'arrow', from: [0.643, -0.686], to: [0.021, -0.064], bend: 0.3 },
                    { kind: 'valley', from: [0.035, -0.742], to: [-0.389, -0.318] },
                    { kind: 'arrow', from: [-0.643, -0.686], to: [-0.021, -0.064], bend: -0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the left and right corners of the square in, so they meet in the middle.',
                he: 'קפלו פנימה את הפינה השמאלית ואת הפינה הימנית של הריבוע, כך שייפגשו באמצע.',
            },
            tip: {
                en: 'these make two pockets',
                he: 'כך נוצרים שני כיסים',
            },
            diagram: {
                scale: 246,
                origin: [200, 63],
                shapes: [
                    { kind: 'poly', points: [[-0.707, -0.707], [0.707, -0.707], [0, 0]], face: 'back' },
                    { kind: 'poly', points: [[0.707, -0.707], [0, -0.707], [0, 0]], face: 'front' },
                    { kind: 'poly', points: [[-0.707, -0.707], [0, 0], [0, -0.707]], face: 'front' },
                    { kind: 'poly', points: [[0, -0.707], [-0.354, -0.354], [0, 0], [0.354, -0.354]], face: 'front' },
                    { kind: 'poly', points: [[0, -0.707], [0, 0], [0.354, -0.354]], face: 'flap' },
                    { kind: 'poly', points: [[0, 0], [0, -0.707], [-0.354, -0.354]], face: 'flap' },
                    { kind: 'valley', from: [0.177, -0.58], to: [0.177, -0.127] },
                    { kind: 'arrow', from: [0.332, -0.354], to: [0.021, -0.354], bend: 0.3 },
                    { kind: 'valley', from: [-0.177, -0.58], to: [-0.177, -0.127] },
                    { kind: 'arrow', from: [-0.332, -0.354], to: [-0.021, -0.354], bend: -0.4 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the two loose points at the top down to the center.',
                he: 'קפלו את שני הקצוות החופשיים שלמעלה כלפי מטה, אל המרכז.',
            },
            tip: {
                en: 'they lie on the pockets',
                he: 'הם שוכבים על הכיסים',
            },
            diagram: {
                scale: 246,
                origin: [200, 63],
                shapes: [
                    { kind: 'poly', points: [[-0.707, -0.707], [0.707, -0.707], [0, 0]], face: 'back' },
                    { kind: 'poly', points: [[0.707, -0.707], [0, -0.707], [0, 0]], face: 'front' },
                    { kind: 'poly', points: [[-0.707, -0.707], [0, 0], [0, -0.707]], face: 'front' },
                    { kind: 'poly', points: [[0, -0.707], [-0.177, -0.53], [-0.177, -0.177], [0, 0], [0.177, -0.177], [0.177, -0.53]], face: 'front' },
                    { kind: 'poly', points: [[0, -0.707], [0, 0], [0.177, -0.177], [0.177, -0.53]], face: 'flap' },
                    { kind: 'poly', points: [[0, 0], [0, -0.707], [-0.177, -0.53], [-0.177, -0.177]], face: 'flap' },
                    { kind: 'poly', points: [[0.177, -0.53], [0, -0.354], [0.177, -0.177]], face: 'flap' },
                    { kind: 'poly', points: [[-0.177, -0.177], [0, -0.354], [-0.177, -0.53]], face: 'flap' },
                    { kind: 'valley', from: [-0.227, -0.177], to: [0.227, -0.177] },
                    { kind: 'arrow', from: [0.035, -0.021], to: [0.035, -0.332], bend: 0.4 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold each little triangle over along the edge of the pocket beside it, and tuck it into the pocket.',
                he: 'קפלו כל משולש קטן לאורך שפת הכיס שלידו, והכניסו אותו לתוך הכיס.',
            },
            tip: {
                en: 'slide it in all the way',
                he: 'להחליק עד הסוף',
            },
            diagram: {
                scale: 246,
                origin: [200, 63],
                shapes: [
                    { kind: 'poly', points: [[-0.707, -0.707], [0.707, -0.707], [0, 0]], face: 'back' },
                    { kind: 'poly', points: [[0.707, -0.707], [0, -0.707], [0, 0]], face: 'front' },
                    { kind: 'poly', points: [[-0.707, -0.707], [0, 0], [0, -0.707]], face: 'front' },
                    { kind: 'poly', points: [[0, -0.707], [-0.177, -0.53], [-0.177, -0.177], [0, 0], [0.177, -0.177], [0.177, -0.53]], face: 'front' },
                    { kind: 'poly', points: [[0, -0.707], [0, -0.177], [0.177, -0.177], [0.177, -0.53]], face: 'flap' },
                    { kind: 'poly', points: [[0, -0.177], [0, -0.707], [-0.177, -0.53], [-0.177, -0.177]], face: 'flap' },
                    { kind: 'poly', points: [[0.177, -0.53], [0, -0.354], [0.177, -0.177]], face: 'flap' },
                    { kind: 'poly', points: [[-0.177, -0.177], [0, -0.354], [-0.177, -0.53]], face: 'flap' },
                    { kind: 'poly', points: [[0, -0.177], [0, -0.354], [-0.177, -0.177]], face: 'flap' },
                    { kind: 'poly', points: [[0, -0.354], [0, -0.177], [0.177, -0.177]], face: 'flap' },
                    { kind: 'valley', from: [0.212, -0.141], to: [-0.035, -0.389] },
                    { kind: 'arrow', from: [0.011, -0.187], to: [0.166, -0.343], bend: 0.5 },
                    { kind: 'valley', from: [-0.212, -0.141], to: [0.035, -0.389] },
                    { kind: 'arrow', from: [-0.011, -0.187], to: [-0.166, -0.343], bend: -0.5 },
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
                scale: 246,
                origin: [200, 85],
                shapes: [
                    { kind: 'poly', points: [[-0.707, -0.707], [0.707, -0.707], [0, 0]], face: 'back' },
                    { kind: 'poly', points: [[0.707, -0.707], [0, -0.707], [0, 0]], face: 'front' },
                    { kind: 'poly', points: [[-0.707, -0.707], [0, 0], [0, -0.707]], face: 'front' },
                    { kind: 'poly', points: [[0, -0.707], [-0.177, -0.53], [-0.177, -0.177], [0, 0], [0.177, -0.177], [0.177, -0.53]], face: 'front' },
                    { kind: 'poly', points: [[0, -0.707], [0, -0.354], [0.177, -0.177], [0.177, -0.53]], face: 'flap' },
                    { kind: 'poly', points: [[0, -0.354], [0, -0.707], [-0.177, -0.53], [-0.177, -0.177]], face: 'flap' },
                    { kind: 'poly', points: [[0.177, -0.53], [0, -0.354], [0.177, -0.177]], face: 'flap' },
                    { kind: 'poly', points: [[-0.177, -0.177], [0, -0.354], [-0.177, -0.53]], face: 'flap' },
                    { kind: 'turnOver', at: [0, 0.18] },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the bottom corners of this front layer up to the top point, as before.',
                he: 'קפלו את הפינות התחתונות של השכבה הקדמית הזאת כלפי מעלה, אל הקצה העליון, כמו קודם.',
            },
            tip: {
                en: 'a square on its corner',
                he: 'ריבוע על הפינה שלו',
            },
            diagram: {
                scale: 246,
                origin: [200, 59],
                shapes: [
                    { kind: 'poly', points: [[0.707, -0.707], [-0.707, -0.707], [0, 0]], face: 'front' },
                    { kind: 'valley', from: [-0.035, -0.742], to: [0.389, -0.318] },
                    { kind: 'arrow', from: [0.643, -0.686], to: [0.021, -0.064], bend: 0.3 },
                    { kind: 'valley', from: [0.035, -0.742], to: [-0.389, -0.318] },
                    { kind: 'arrow', from: [-0.643, -0.686], to: [-0.021, -0.064], bend: -0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the left and right corners of the square in, so they meet in the middle.',
                he: 'קפלו פנימה את הפינה השמאלית ואת הפינה הימנית של הריבוע, כך שייפגשו באמצע.',
            },
            tip: {
                en: 'same as the first side',
                he: 'כמו בצד הראשון',
            },
            diagram: {
                scale: 246,
                origin: [200, 63],
                shapes: [
                    { kind: 'poly', points: [[0, -0.707], [-0.354, -0.354], [0, 0], [0.354, -0.354]], face: 'front' },
                    { kind: 'poly', points: [[0, 0], [0.354, -0.354], [0, -0.707]], face: 'flap' },
                    { kind: 'poly', points: [[0, 0], [0, -0.707], [-0.354, -0.354]], face: 'flap' },
                    { kind: 'valley', from: [0.177, -0.58], to: [0.177, -0.127] },
                    { kind: 'arrow', from: [0.332, -0.354], to: [0.021, -0.354], bend: 0.3 },
                    { kind: 'valley', from: [-0.177, -0.58], to: [-0.177, -0.127] },
                    { kind: 'arrow', from: [-0.332, -0.354], to: [-0.021, -0.354], bend: -0.4 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the two loose points at the top down to the center.',
                he: 'קפלו את שני הקצוות החופשיים שלמעלה כלפי מטה, אל המרכז.',
            },
            tip: {
                en: 'they lie on the pockets',
                he: 'הם שוכבים על הכיסים',
            },
            diagram: {
                scale: 246,
                origin: [200, 63],
                shapes: [
                    { kind: 'poly', points: [[0, -0.707], [-0.177, -0.53], [-0.177, -0.177], [0, 0], [0.177, -0.177], [0.177, -0.53]], face: 'front' },
                    { kind: 'poly', points: [[0, 0], [0.177, -0.177], [0.177, -0.53], [0, -0.707]], face: 'flap' },
                    { kind: 'poly', points: [[0, 0], [0, -0.707], [-0.177, -0.53], [-0.177, -0.177]], face: 'flap' },
                    { kind: 'poly', points: [[0, -0.354], [0.177, -0.177], [0.177, -0.53]], face: 'flap' },
                    { kind: 'poly', points: [[-0.177, -0.177], [0, -0.354], [-0.177, -0.53]], face: 'flap' },
                    { kind: 'valley', from: [-0.227, -0.177], to: [0.227, -0.177] },
                    { kind: 'arrow', from: [0.035, -0.021], to: [0.035, -0.332], bend: 0.4 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold each little triangle over along the edge of the pocket beside it, and tuck it into the pocket.',
                he: 'קפלו כל משולש קטן לאורך שפת הכיס שלידו, והכניסו אותו לתוך הכיס.',
            },
            tip: {
                en: 'slide it in all the way',
                he: 'להחליק עד הסוף',
            },
            diagram: {
                scale: 246,
                origin: [200, 63],
                shapes: [
                    { kind: 'poly', points: [[0, -0.707], [-0.177, -0.53], [-0.177, -0.177], [0, 0], [0.177, -0.177], [0.177, -0.53]], face: 'front' },
                    { kind: 'poly', points: [[0.177, -0.177], [0.177, -0.53], [0, -0.707], [0, -0.177]], face: 'flap' },
                    { kind: 'poly', points: [[0, -0.177], [0, -0.707], [-0.177, -0.53], [-0.177, -0.177]], face: 'flap' },
                    { kind: 'poly', points: [[0, -0.354], [0.177, -0.177], [0.177, -0.53]], face: 'flap' },
                    { kind: 'poly', points: [[-0.177, -0.177], [0, -0.354], [-0.177, -0.53]], face: 'flap' },
                    { kind: 'poly', points: [[0, -0.177], [0, -0.354], [-0.177, -0.177]], face: 'flap' },
                    { kind: 'poly', points: [[0, -0.354], [0, -0.177], [0.177, -0.177]], face: 'flap' },
                    { kind: 'valley', from: [0.212, -0.141], to: [-0.035, -0.389] },
                    { kind: 'arrow', from: [0.011, -0.187], to: [0.166, -0.343], bend: 0.5 },
                    { kind: 'valley', from: [-0.212, -0.141], to: [0.035, -0.389] },
                    { kind: 'arrow', from: [-0.011, -0.187], to: [-0.166, -0.343], bend: -0.5 },
                ],
            },
        },
        {
            instruction: {
                en: 'There is a little hole at the bottom point. Hold the model loosely and blow into the hole.',
                he: 'בקצה התחתון יש חור קטן. החזיקו את הדגם בעדינות ונשפו לתוך החור.',
            },
            tip: {
                en: 'one strong puff',
                he: 'נשיפה אחת חזקה',
            },
            diagram: {
                scale: 246,
                origin: [200, 26],
                shapes: [
                    { kind: 'poly', points: [[0, -0.707], [-0.177, -0.53], [-0.177, -0.177], [0, 0], [0.177, -0.177], [0.177, -0.53]], face: 'front' },
                    { kind: 'poly', points: [[0.177, -0.177], [0.177, -0.53], [0, -0.707], [0, -0.354]], face: 'flap' },
                    { kind: 'poly', points: [[0, -0.354], [0, -0.707], [-0.177, -0.53], [-0.177, -0.177]], face: 'flap' },
                    { kind: 'poly', points: [[0, -0.354], [0.177, -0.177], [0.177, -0.53]], face: 'flap' },
                    { kind: 'poly', points: [[-0.177, -0.177], [0, -0.354], [-0.177, -0.53]], face: 'flap' },
                    { kind: 'arrow', from: [0, -1.007], to: [0, -0.727], bend: 0 },
                ],
            },
        },
        {
            instruction: {
                en: 'Your balloon is ready. Press the corners gently to make it a neat cube.',
                he: 'הבלון מוכן. לחצו בעדינות על הפינות כדי שיהיה קובייה מסודרת.',
            },
            tip: {
                en: 'toss it up and catch it',
                he: 'זרקו למעלה ותפסו',
            },
            diagram: {
                scale: 260,
                origin: [200, 150],
                shapes: [
                    { kind: 'poly', points: [[-0.239, -0.191], [0.073, -0.259], [0.073, 0.064], [-0.239, 0.132]], face: 'front' },
                    { kind: 'poly', points: [[0.073, -0.259], [0.239, -0.132], [0.239, 0.191], [0.073, 0.064]], face: 'flap' },
                    { kind: 'poly', points: [[-0.239, 0.132], [0.073, 0.064], [0.239, 0.191], [-0.073, 0.259]], face: 'front' },
                ],
            },
        },
    ],
};
