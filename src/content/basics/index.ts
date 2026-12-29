import type { Guide } from '../../models/Guide';
import { birdBase } from './birdBase';
import { blintzBase } from './blintzBase';
import { frogBase } from './frogBase';
import { insideReverseFold } from './insideReverseFold';
import { kiteBase } from './kiteBase';
import { mountainFold } from './mountainFold';
import { outsideReverseFold } from './outsideReverseFold';
import { petalFold } from './petalFold';
import { pleatFold } from './pleatFold';
import { squareBase } from './squareBase';
import { squashFold } from './squashFold';
import { valleyFold } from './valleyFold';
import { waterbombBase } from './waterbombBase';
import { windmillBase } from './windmillBase';

/** The types of folds, easiest first. */
export const FOLDS: Guide[] = [
    valleyFold,
    mountainFold,
    pleatFold,
    insideReverseFold,
    outsideReverseFold,
    squashFold,
    petalFold,
];

/** The bases that models start from, easiest first. */
export const BASES: Guide[] = [
    kiteBase,
    blintzBase,
    waterbombBase,
    squareBase,
    windmillBase,
    birdBase,
    frogBase,
];
