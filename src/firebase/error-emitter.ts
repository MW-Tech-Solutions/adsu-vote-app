'use client';

import { EventEmitter } from 'events';

/**
 * Centralized error emitter for handling Firestore permission errors.
 */
class ErrorEmitter extends EventEmitter {}

export const errorEmitter = new ErrorEmitter();
