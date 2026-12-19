import type { Guide } from '../../models/Guide';
import { angelfish } from './angelfish';
import { catFace } from './catFace';
import { crane } from './crane';
import { doubleBoat } from './doubleBoat';
import { flappingBird } from './flappingBird';
import { fortuneTeller } from './fortuneTeller';
import { house } from './house';
import { jumpingFrog } from './jumpingFrog';
import { paperBanger } from './paperBanger';
import { paperBoat } from './paperBoat';
import { paperCup } from './paperCup';
import { paperDart } from './paperDart';
import { paperHat } from './paperHat';
import { pictureFrame } from './pictureFrame';
import { pig } from './pig';
import { pigeon } from './pigeon';
import { pinwheel } from './pinwheel';
import { puppyFace } from './puppyFace';
import { samuraiHelmet } from './samuraiHelmet';
import { swan } from './swan';

/** The bundled guides, in catalog order: easiest first. */
export const GUIDES: Guide[] = [
    paperCup,
    puppyFace,
    catFace,
    house,
    paperHat,
    pictureFrame,
    fortuneTeller,
    paperDart,
    paperBanger,
    swan,
    angelfish,
    pinwheel,
    doubleBoat,
    pigeon,
    pig,
    samuraiHelmet,
    paperBoat,
    flappingBird,
    jumpingFrog,
    crane,
];
