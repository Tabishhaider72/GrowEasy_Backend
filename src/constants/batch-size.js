import { env } from '../configs/env.js';

export const BATCH_SIZE = parseInt(env.MAX_BATCH_SIZE, 10) || 100;
