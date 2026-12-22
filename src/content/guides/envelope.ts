// Made by scripts/guides/build.mjs from models/envelope.mjs; edit that file instead.
import type { Guide } from '../../models/Guide';

export const envelope: Guide = {
    id: 'envelope',
    name: {
        en: 'Square Envelope',
        he: 'מעטפה מרובעת',
    },
    description: {
        en: 'A little envelope for a note or a card. No glue needed.',
        he: 'מעטפה קטנה לפתק או לכרטיס. לא צריך דבק.',
    },
    coverAlt: {
        en: 'A square paper envelope with a pointed flap.',
        he: 'מעטפת נייר מרובעת עם דש מחודד.',
    },
    level: 1,
    sheets: 1,
    minutes: 3,
    tape: 'bands',
    paperColor: '#D9B48F',
    flapColor: '#C99E74',
    requirementKeys: [
        'ציוד_דף_מרובע',
        'ציוד_שולחן',
    ],
    cover: {
        scale: 260,
        origin: [200, 137],
        shapes: [
            { kind: 'poly', points: [[0.5, 0.4], [0.5, -0.5], [-0.5, -0.5], [-0.5, 0.4]], face: 'back' },
            { kind: 'poly', points: [[-0.5, -0.5], [0, 0], [-0.4, 0.4], [-0.5, 0.4]], face: 'flap' },
            { kind: 'poly', points: [[0.4, 0.4], [0, 0], [0.5, -0.5], [0.5, 0.4]], face: 'flap' },
            { kind: 'poly', points: [[0.5, -0.5], [0, 0], [-0.5, -0.5]], face: 'flap' },
            { kind: 'poly', points: [[0, -0.2], [0.5, 0.3], [0.5, 0.4], [-0.5, 0.4], [-0.5, 0.3]], face: 'flap' },
        ],
    },
    steps: [
        {
            instruction: {
                en: 'Place the paper with one corner pointing at you, colored side down. Fold it in half both ways, and open it each time.',
                he: 'הניחו את הנייר כשפינה אחת פונה אליכם והצד הצבעוני למטה. קפלו אותו לחצי בשני הכיוונים, ופתחו בכל פעם.',
            },
            tip: {
                en: 'this marks the center',
                he: 'כך מסמנים את המרכז',
            },
            diagram: {
                scale: 118,
                origin: [200, 150],
                shapes: [
                    { kind: 'poly', points: [[0, 1], [1, 0], [0, -1], [-1, 0]], face: 'back' },
                    { kind: 'valley', from: [0, -1.05], to: [0, 1.05] },
                    { kind: 'arrow', from: [-0.6, -0.15], to: [0.6, -0.15], bend: -0.3 },
                    { kind: 'valley', from: [-1.05, 0], to: [1.05, 0] },
                    { kind: 'arrow', from: [0.15, -0.6], to: [0.15, 0.6], bend: 0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the left and right corners to the center.',
                he: 'קפלו את הפינה השמאלית ואת הפינה הימנית אל המרכז.',
            },
            tip: {
                en: 'the tips just touch',
                he: 'הקצוות רק נוגעים',
            },
            diagram: {
                scale: 118,
                origin: [200, 150],
                shapes: [
                    { kind: 'poly', points: [[0, 1], [1, 0], [0, -1], [-1, 0]], face: 'back' },
                    { kind: 'crease', from: [0, 0.96], to: [0, -0.96] },
                    { kind: 'crease', from: [-0.96, 0], to: [0.96, 0] },
                    { kind: 'valley', from: [-0.5, -0.55], to: [-0.5, 0.55] },
                    { kind: 'arrow', from: [-0.94, 0], to: [-0.06, 0], bend: 0.3 },
                    { kind: 'valley', from: [0.5, -0.55], to: [0.5, 0.55] },
                    { kind: 'arrow', from: [0.94, 0], to: [0.06, 0], bend: -0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the bottom corner up to the center, over the side flaps.',
                he: 'קפלו את הפינה התחתונה כלפי מעלה אל המרכז, מעל הדשים שבצדדים.',
            },
            tip: {
                en: 'this is the pocket',
                he: 'זה הכיס',
            },
            diagram: {
                scale: 118,
                origin: [200, 150],
                shapes: [
                    { kind: 'poly', points: [[0, 1], [0.5, 0.5], [0.5, -0.5], [0, -1], [-0.5, -0.5], [-0.5, 0.5]], face: 'back' },
                    { kind: 'poly', points: [[-0.5, -0.5], [0, 0], [-0.5, 0.5]], face: 'flap' },
                    { kind: 'poly', points: [[0.5, 0.5], [0, 0], [0.5, -0.5]], face: 'flap' },
                    { kind: 'crease', from: [0, 0.96], to: [0, -0.96] },
                    { kind: 'crease', from: [0.46, 0], to: [-0.46, 0] },
                    { kind: 'valley', from: [-0.55, -0.5], to: [0.55, -0.5] },
                    { kind: 'arrow', from: [0.016, -0.94], to: [0.016, -0.06], bend: 0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Fold the top corner down, so it reaches a little past the center.',
                he: 'קפלו את הפינה העליונה כלפי מטה, כך שתגיע קצת אחרי המרכז.',
            },
            tip: {
                en: 'the lid',
                he: 'המכסה',
            },
            diagram: {
                scale: 165,
                origin: [200, 191],
                shapes: [
                    { kind: 'poly', points: [[0, 1], [0.5, 0.5], [0.5, -0.5], [-0.5, -0.5], [-0.5, 0.5]], face: 'back' },
                    { kind: 'poly', points: [[-0.5, -0.5], [0, 0], [-0.5, 0.5]], face: 'flap' },
                    { kind: 'poly', points: [[0.5, 0.5], [0, 0], [0.5, -0.5]], face: 'flap' },
                    { kind: 'poly', points: [[0.5, -0.5], [0, 0], [-0.5, -0.5]], face: 'flap' },
                    { kind: 'crease', from: [0.46, 0], to: [-0.46, 0] },
                    { kind: 'crease', from: [0, -0.46], to: [0, 0.96] },
                    { kind: 'valley', from: [-0.55, 0.4], to: [0.55, 0.4] },
                    { kind: 'arrow', from: [0.016, 0.921], to: [0.016, -0.121], bend: 0.3 },
                ],
            },
        },
        {
            instruction: {
                en: 'Your envelope is ready. Slip a note under the lid.',
                he: 'המעטפה מוכנה. הכניסו פתק מתחת למכסה.',
            },
            tip: {
                en: 'add a sticker to close it',
                he: 'מדבקה תסגור אותה',
            },
            diagram: {
                scale: 260,
                origin: [200, 137],
                shapes: [
                    { kind: 'poly', points: [[0.5, 0.4], [0.5, -0.5], [-0.5, -0.5], [-0.5, 0.4]], face: 'back' },
                    { kind: 'poly', points: [[-0.5, -0.5], [0, 0], [-0.4, 0.4], [-0.5, 0.4]], face: 'flap' },
                    { kind: 'poly', points: [[0.4, 0.4], [0, 0], [0.5, -0.5], [0.5, 0.4]], face: 'flap' },
                    { kind: 'poly', points: [[0.5, -0.5], [0, 0], [-0.5, -0.5]], face: 'flap' },
                    { kind: 'poly', points: [[0, -0.2], [0.5, 0.3], [0.5, 0.4], [-0.5, 0.4], [-0.5, 0.3]], face: 'flap' },
                ],
            },
        },
    ],
};
