/**
 * Redux Typed Hooks
 * Pre-typed versions of useDispatch and useSelector
 */

import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from './store';

/**
 * Typed dispatch hook
 */
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();

/**
 * Typed selector hook
 */
export const useAppSelector = useSelector.withTypes<RootState>();
