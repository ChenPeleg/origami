// Made by scripts/guides/build.mjs from models/penguin.mjs; edit that file instead.
import type { Guide } from '../../models/Guide';
import { kiteBase } from '../basics/kiteBase';
import { stepsOfBase } from '../basics/stepsOfBase';

export const penguin: Guide = {
    id: 'penguin',
    name: {
        en: 'Penguin',
        he: 'פינגווין',
    },
    description: {
        en: 'A standing penguin with a white belly, from the kite base.',
        he: 'פינגווין עומד עם בטן לבנה, מבסיס העפיפון.',
    },
    coverAlt: {
        en: 'A folded paper penguin standing upright, with a white belly and its head bent forward.',
        he: 'פינגווין מנייר מקופל עומד זקוף, עם בטן לבנה וראש שמוטה קדימה.',
    },
    level: 1,
    sheets: 1,
    minutes: 8,
    tape: 'dots',
    paperColor: '#5E6B7A',
    flapColor: '#4C5866',
    requirementKeys: [
        'ציוד_דף_מרובע',
        'ציוד_שולחן',
        'ציוד_עט',
    ],
    cover: {
        scale: 183,
        origin: [170, 140],
        shapes: [
            { kind: 'poly', points: [[0, -0.66], [0, 0.62], [0.269, 0.351], [0.586, -0.414], [0.268, -0.732]], face: 'back' },
            { kind: 'poly', points: [[0.063, 0.557], [0.2, -0.414], [0.586, -0.414], [0.269, 0.351]], face: 'front' },
            { kind: 'poly', points: [[0.154, 0.466], [0.392, -0.359], [0.2, -0.414], [0.063, 0.557]], face: 'backShade' },
            { kind: 'poly', points: [[0, 0.62], [-0.18, 0.62], [-0.18, 0.537], [0.269, 0.351]], face: 'flap' },
            { kind: 'poly', points: [[-0.12, 0.62], [-0.12, 0.562], [-0.18, 0.537], [-0.18, 0.62]], face: 'backShade' },
            { kind: 'poly', points: [[-0.12, 0.6], [-0.18, 0.592], [-0.18, 0.537], [-0.12, 0.562]], face: 'flap' },
            { kind: 'poly', points: [[-0.12, 0.58], [-0.18, 0.562], [-0.18, 0.592], [-0.12, 0.6]], face: 'backShade' },
            { kind: 'poly', points: [[-0.26, 0.62], [-0.12, 0.562], [-0.12, 0.62]], face: 'flap' },
            { kind: 'eye', at: [-0.06, 0.585] },
        ],
    },
    steps: [
        ...stepsOfBase(kiteBase),
        {
            instruction: {
                en: 'Turn the paper around, so the long point is at the top.',
                he: 'סובבו את הנייר, כך שהקצה הארוך יהיה למעלה.',
            },
            tip: {
                en: 'the flaps stay on top',
                he: 'הדשים נשארים למעלה',
            },
            diagram: {
                scale: 118,
                origin: [200, 150],
                shapes: [
                    { kind: 'poly', points: [[0, 1], [0.586, 0.414], [0, -1], [-0.586, 0.414]], face: 'back' },
                    { kind: 'poly', points: [[0, -1], [0, 0.414], [-0.586, 0.414]], face: 'front' },
                    { kind: 'poly', points: [[0.586, 0.414], [0, 0.414], [0, -1]], face: 'front' },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the inner edge of each flap back out, along a line from the top point. Leave a thin strip in the middle open.',
                he: 'קפלו את הקצה הפנימי של כל דש בחזרה החוצה, לאורך קו שיוצא מהקצה העליון. השאירו פס דק פתוח באמצע.',
            },
            tip: {
                en: 'the white belly',
                he: 'הבטן הלבנה',
            },
            diagram: {
                scale: 118,
                origin: [200, 153],
                shapes: [
                    { kind: 'poly', points: [[0, -1], [-0.586, -0.414], [0, 1], [0.586, -0.414]], face: 'back' },
                    { kind: 'poly', points: [[0, 1], [0, -0.414], [0.586, -0.414]], face: 'front' },
                    { kind: 'poly', points: [[-0.586, -0.414], [0, -0.414], [0, 1]], face: 'front' },
                    { kind: 'valley', from: [0.007, 1.05], to: [-0.207, -0.464] },
                    { kind: 'arrow', from: [-0.045, -0.236], to: [-0.3, -0.2], bend: 0.3 },
                    { kind: 'valley', from: [-0.007, 1.05], to: [0.207, -0.464] },
                    { kind: 'arrow', from: [0.045, -0.236], to: [0.3, -0.2], bend: -0.4 },
                ],
            },
        },
        {
            instruction: {
                en: 'Make a small zigzag at the top point: fold the tip behind, then fold it back up a little lower.',
                he: 'עשו זיגזג קטן בקצה העליון: קפלו את הקצה לאחור, ואז החזירו אותו למעלה מעט נמוך יותר.',
            },
            tip: {
                en: 'this is the beak',
                he: 'זה המקור',
            },
            diagram: {
                scale: 118,
                origin: [200, 150],
                shapes: [
                    { kind: 'poly', points: [[0, -1], [-0.586, -0.414], [0, 1], [0.586, -0.414]], face: 'back' },
                    { kind: 'poly', points: [[0, 1], [0.2, -0.414], [0.586, -0.414]], face: 'front' },
                    { kind: 'poly', points: [[-0.586, -0.414], [-0.2, -0.414], [0, 1]], face: 'front' },
                    { kind: 'poly', points: [[-0.2, -0.414], [-0.392, -0.359], [0, 1]], face: 'backShade' },
                    { kind: 'poly', points: [[0, 1], [0.392, -0.359], [0.2, -0.414]], face: 'backShade' },
                    { kind: 'mountain', from: [-0.133, 0.8], to: [0.133, 0.8] },
                    { kind: 'arrowBehind', from: [0.008, 0.951], to: [0.01, 0.64], bend: 0.5 },
                    { kind: 'valley', from: [-0.13, 0.74], to: [0.13, 0.74] },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the paper in half along the middle, with the left half going behind.',
                he: 'קפלו את הנייר לחצי לאורך האמצע, כשהחצי השמאלי הולך לאחור.',
            },
            tip: {
                en: 'the belly is on the left edge',
                he: 'הבטן בקצה השמאלי',
            },
            diagram: {
                scale: 118,
                origin: [200, 143],
                shapes: [
                    { kind: 'poly', points: [[-0.058, 0.74], [0, 0.88], [0.058, 0.74]], face: 'backShade' },
                    { kind: 'poly', points: [[0, 0.88], [0.02, 0.74], [0.058, 0.74]], face: 'flap' },
                    { kind: 'poly', points: [[-0.02, 0.74], [0, 0.88], [-0.058, 0.74]], face: 'flap' },
                    { kind: 'poly', points: [[-0.04, 0.74], [0, 0.88], [-0.02, 0.74]], face: 'backShade' },
                    { kind: 'poly', points: [[0, 0.88], [0.04, 0.74], [0.02, 0.74]], face: 'backShade' },
                    { kind: 'poly', points: [[0, -1], [-0.586, -0.414], [-0.083, 0.8], [0.083, 0.8], [0.586, -0.414]], face: 'back' },
                    { kind: 'poly', points: [[0.028, 0.8], [0.2, -0.414], [0.586, -0.414], [0.083, 0.8]], face: 'front' },
                    { kind: 'poly', points: [[-0.586, -0.414], [-0.2, -0.414], [-0.028, 0.8], [-0.083, 0.8]], face: 'front' },
                    { kind: 'poly', points: [[-0.2, -0.414], [-0.392, -0.359], [-0.058, 0.8], [-0.028, 0.8]], face: 'backShade' },
                    { kind: 'poly', points: [[0.058, 0.8], [0.392, -0.359], [0.2, -0.414], [0.028, 0.8]], face: 'backShade' },
                    { kind: 'mountain', from: [0, -1.05], to: [0, 0.93] },
                    { kind: 'arrowBehind', from: [-0.35, -0.2], to: [0.35, -0.2], bend: -0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the top point down to the left, press hard, and open it again.',
                he: 'קפלו את הקצה העליון כלפי מטה ושמאלה, הדקו היטב ופתחו שוב.',
            },
            tip: {
                en: 'this crease will be the neck',
                he: 'הקו הזה יהיה הצוואר',
            },
            diagram: {
                scale: 118,
                origin: [175, 143],
                shapes: [
                    { kind: 'poly', points: [[0, 0.88], [0.058, 0.74], [0, 0.74]], face: 'backShade' },
                    { kind: 'poly', points: [[0, 0.88], [0.02, 0.74], [0.058, 0.74]], face: 'flap' },
                    { kind: 'poly', points: [[0, 0.88], [0.04, 0.74], [0.02, 0.74]], face: 'backShade' },
                    { kind: 'poly', points: [[0, -1], [0, 0.8], [0.083, 0.8], [0.586, -0.414]], face: 'back' },
                    { kind: 'poly', points: [[0.028, 0.8], [0.2, -0.414], [0.586, -0.414], [0.083, 0.8]], face: 'front' },
                    { kind: 'poly', points: [[0.058, 0.8], [0.392, -0.359], [0.2, -0.414], [0.028, 0.8]], face: 'backShade' },
                    { kind: 'valley', from: [-0.035, 0.655], to: [0.304, 0.316] },
                    { kind: 'arrow', from: [0.082, 0.774], to: [-0.154, 0.538], bend: 0.4 },
                ],
            },
        },
        {
            instruction: {
                en: 'Open the two layers of the top point, and turn it down over the outside along that crease. Halfway, it looks like this. Press flat.',
                he: 'פתחו את שתי השכבות של הקצה העליון, והפכו אותו כלפי מטה מעל החלק החיצוני, לאורך אותו קו. באמצע הקיפול זה נראה כך. השטיחו.',
            },
            tip: {
                en: 'an outside reverse fold',
                he: 'קיפול הפוך חיצוני',
            },
            diagram: {
                scale: 170,
                origin: [179, 134],
                shapes: [
                    { kind: 'poly', points: [[0.22, 0.376], [-0.163, 0.592], [-0.158, 0.593], [0, 0.508]], face: 'backShade' },
                    { kind: 'poly', points: [[0.051, 0.477], [-0.16, 0.593], [-0.163, 0.592], [0.22, 0.376]], face: 'flap' },
                    { kind: 'poly', points: [[0.164, -0.273], [0.321, -0.165], [0.126, 0.432], [0.051, 0.477]], face: 'front' },
                    { kind: 'poly', points: [[0.48, -0.147], [0.164, -0.273], [0.051, 0.477], [0.22, 0.376]], face: 'back' },
                    { kind: 'poly', points: [[0, -0.819], [0.48, -0.147], [0.22, 0.376], [0, 0.508]], face: 'front' },
                    { kind: 'poly', points: [[0, -0.819], [0, 0.508], [0.114, 0.148], [0.248, -0.644]], face: 'back' },
                    { kind: 'poly', points: [[0.026, 0.424], [0.085, -0.443], [0.248, -0.644], [0.114, 0.148]], face: 'front' },
                    { kind: 'poly', points: [[0.065, 0.301], [0.166, -0.498], [0.085, -0.443], [0.026, 0.424]], face: 'backShade' },
                    { kind: 'poly', points: [[-0.184, 0.544], [0.065, 0.301], [0.026, 0.424], [-0.171, 0.569]], face: 'flap' },
                    { kind: 'poly', points: [[-0.171, 0.569], [0.026, 0.424], [0.114, 0.148], [-0.196, 0.522]], face: 'backShade' },
                    { kind: 'poly', points: [[0, 0.508], [-0.158, 0.593], [-0.196, 0.522], [0.114, 0.148]], face: 'flap' },
                    { kind: 'poly', points: [[-0.105, 0.565], [-0.132, 0.515], [-0.196, 0.522], [-0.158, 0.593]], face: 'backShade' },
                    { kind: 'poly', points: [[-0.114, 0.548], [-0.171, 0.569], [-0.196, 0.522], [-0.132, 0.515]], face: 'flap' },
                    { kind: 'poly', points: [[-0.124, 0.53], [-0.184, 0.544], [-0.171, 0.569], [-0.114, 0.548]], face: 'backShade' },
                    { kind: 'poly', points: [[-0.228, 0.631], [-0.124, 0.53], [-0.114, 0.548]], face: 'flap' },
                    { kind: 'poly', points: [[-0.228, 0.631], [-0.114, 0.548], [-0.132, 0.515]], face: 'backShade' },
                    { kind: 'poly', points: [[-0.228, 0.631], [-0.132, 0.515], [-0.105, 0.565]], face: 'flap' },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the bottom point up, press hard, and open it again.',
                he: 'קפלו את הקצה התחתון כלפי מעלה, הדקו היטב ופתחו שוב.',
            },
            tip: {
                en: 'this crease will be the tail',
                he: 'הקו הזה יהיה הזנב',
            },
            diagram: {
                scale: 153,
                origin: [175, 121],
                shapes: [
                    { kind: 'poly', points: [[0, -1], [0, 0.62], [0.269, 0.351], [0.586, -0.414]], face: 'back' },
                    { kind: 'poly', points: [[0.063, 0.557], [0.2, -0.414], [0.586, -0.414], [0.269, 0.351]], face: 'front' },
                    { kind: 'poly', points: [[0.154, 0.466], [0.392, -0.359], [0.2, -0.414], [0.063, 0.557]], face: 'backShade' },
                    { kind: 'poly', points: [[0, 0.62], [-0.18, 0.62], [-0.18, 0.537], [0.269, 0.351]], face: 'flap' },
                    { kind: 'poly', points: [[-0.12, 0.62], [-0.12, 0.562], [-0.18, 0.537], [-0.18, 0.62]], face: 'backShade' },
                    { kind: 'poly', points: [[-0.12, 0.6], [-0.18, 0.592], [-0.18, 0.537], [-0.12, 0.562]], face: 'flap' },
                    { kind: 'poly', points: [[-0.12, 0.58], [-0.18, 0.562], [-0.18, 0.592], [-0.12, 0.6]], face: 'backShade' },
                    { kind: 'poly', points: [[-0.26, 0.62], [-0.12, 0.562], [-0.12, 0.62]], face: 'flap' },
                    { kind: 'valley', from: [-0.048, -0.647], to: [0.316, -0.745] },
                    { kind: 'arrow', from: [0.016, -0.964], to: [0.166, -0.405], bend: -0.4 },
                ],
            },
        },
        {
            instruction: {
                en: 'Open the layers a little, and push the bottom point up inside along that crease. Halfway, it looks like this. Press flat.',
                he: 'פתחו מעט את השכבות, ודחפו את הקצה התחתון פנימה כלפי מעלה, לאורך אותו קו. באמצע הקיפול זה נראה כך. השטיחו.',
            },
            tip: {
                en: 'an inside reverse fold',
                he: 'קיפול הפוך פנימי',
            },
            diagram: {
                scale: 153,
                origin: [180, 143],
                shapes: [
                    { kind: 'poly', points: [[-0.051, 0.523], [-0.11, 0.643], [-0.051, 0.57]], face: 'backShade' },
                    { kind: 'poly', points: [[-0.076, 0.534], [-0.051, 0.523], [-0.051, 0.57], [-0.076, 0.601]], face: 'flap' },
                    { kind: 'poly', points: [[0.114, 0.148], [-0.076, 0.534], [-0.076, 0.601], [0, 0.508]], face: 'backShade' },
                    { kind: 'poly', points: [[0.026, 0.424], [-0.076, 0.578], [-0.076, 0.534], [0.114, 0.148]], face: 'flap' },
                    { kind: 'poly', points: [[0.065, 0.301], [-0.076, 0.554], [-0.076, 0.578], [0.026, 0.424]], face: 'backShade' },
                    { kind: 'poly', points: [[0.085, -0.443], [0.166, -0.498], [0.065, 0.301], [0.026, 0.424]], face: 'front' },
                    { kind: 'poly', points: [[0.248, -0.644], [0.085, -0.443], [0.026, 0.424], [0.114, 0.148]], face: 'back' },
                    { kind: 'poly', points: [[0.113, -0.739], [0.248, -0.644], [0.114, 0.148], [0, 0.508], [0, -0.541]], face: 'front' },
                    { kind: 'poly', points: [[0.233, -0.38], [0.113, -0.739], [0, -0.541]], face: 'backShade' },
                    { kind: 'poly', points: [[0.233, -0.38], [0, -0.541], [0.22, -0.511]], face: 'flap' },
                    { kind: 'poly', points: [[0, -0.541], [0, 0.508], [0.22, 0.376], [0.48, -0.147], [0.22, -0.511]], face: 'back' },
                    { kind: 'poly', points: [[0.051, 0.477], [0.164, -0.273], [0.48, -0.147], [0.22, 0.376]], face: 'front' },
                    { kind: 'poly', points: [[0.126, 0.432], [0.321, -0.165], [0.164, -0.273], [0.051, 0.477]], face: 'backShade' },
                    { kind: 'poly', points: [[-0.147, 0.401], [0.126, 0.432], [0.051, 0.477], [-0.147, 0.425]], face: 'flap' },
                    { kind: 'poly', points: [[-0.147, 0.425], [0.051, 0.477], [0.22, 0.376], [-0.147, 0.381]], face: 'backShade' },
                    { kind: 'poly', points: [[0, 0.508], [-0.147, 0.449], [-0.147, 0.381], [0.22, 0.376]], face: 'flap' },
                    { kind: 'poly', points: [[-0.098, 0.468], [-0.098, 0.421], [-0.147, 0.381], [-0.147, 0.449]], face: 'backShade' },
                    { kind: 'poly', points: [[-0.098, 0.452], [-0.147, 0.425], [-0.147, 0.381], [-0.098, 0.421]], face: 'flap' },
                    { kind: 'poly', points: [[-0.098, 0.435], [-0.147, 0.401], [-0.147, 0.425], [-0.098, 0.452]], face: 'backShade' },
                    { kind: 'poly', points: [[-0.213, 0.422], [-0.098, 0.452], [-0.098, 0.421]], face: 'backShade' },
                    { kind: 'poly', points: [[-0.213, 0.422], [-0.098, 0.421], [-0.098, 0.468]], face: 'flap' },
                ],
            },
        },
        {
            instruction: {
                en: 'Draw an eye on each side of the head. Your penguin can stand.',
                he: 'ציירו עין בכל צד של הראש. הפינגווין יכול לעמוד.',
            },
            tip: {
                en: 'make a whole family',
                he: 'אפשר ליצור משפחה שלמה',
            },
            diagram: {
                scale: 183,
                origin: [170, 140],
                shapes: [
                    { kind: 'poly', points: [[0, -0.66], [0, 0.62], [0.269, 0.351], [0.586, -0.414], [0.268, -0.732]], face: 'back' },
                    { kind: 'poly', points: [[0.063, 0.557], [0.2, -0.414], [0.586, -0.414], [0.269, 0.351]], face: 'front' },
                    { kind: 'poly', points: [[0.154, 0.466], [0.392, -0.359], [0.2, -0.414], [0.063, 0.557]], face: 'backShade' },
                    { kind: 'poly', points: [[0, 0.62], [-0.18, 0.62], [-0.18, 0.537], [0.269, 0.351]], face: 'flap' },
                    { kind: 'poly', points: [[-0.12, 0.62], [-0.12, 0.562], [-0.18, 0.537], [-0.18, 0.62]], face: 'backShade' },
                    { kind: 'poly', points: [[-0.12, 0.6], [-0.18, 0.592], [-0.18, 0.537], [-0.12, 0.562]], face: 'flap' },
                    { kind: 'poly', points: [[-0.12, 0.58], [-0.18, 0.562], [-0.18, 0.592], [-0.12, 0.6]], face: 'backShade' },
                    { kind: 'poly', points: [[-0.26, 0.62], [-0.12, 0.562], [-0.12, 0.62]], face: 'flap' },
                    { kind: 'eye', at: [-0.06, 0.585] },
                ],
            },
        },
    ],
};
