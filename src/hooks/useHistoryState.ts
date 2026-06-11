import { useState, useCallback } from 'react';
import { HalftoneParams, DEFAULT_PARAMS } from '../types';

export function useHistoryState(initialState: HalftoneParams) {
  const [present, setPresent] = useState<HalftoneParams>({ ...initialState });
  const [past, setPast] = useState<HalftoneParams[]>([]);
  const [future, setFuture] = useState<HalftoneParams[]>([]);

  const pushState = useCallback(
    (newState: HalftoneParams) => {
      setPast((prevPast) => [...prevPast, present]);
      setPresent(newState);
      setFuture([]); // Clear future on new action
    },
    [present],
  );

  const undo = useCallback(() => {
    if (past.length === 0) return;
    const previous = past[past.length - 1];
    const newPast = past.slice(0, past.length - 1);

    setFuture((prevFuture) => [present, ...prevFuture]);
    setPresent(previous);
    setPast(newPast);
  }, [past, present]);

  const redo = useCallback(() => {
    if (future.length === 0) return;
    const next = future[0];
    const newFuture = future.slice(1);

    setPast((prevPast) => [...prevPast, present]);
    setPresent(next);
    setFuture(newFuture);
  }, [future, present]);

  const reset = useCallback(() => {
    setPast((prevPast) => [...prevPast, present]);
    setPresent({ ...DEFAULT_PARAMS });
    setFuture([]);
  }, [present]);

  // Set state without saving to history (e.g. while dragging a slider)
  const setPresentDirect = useCallback((newState: HalftoneParams) => {
    setPresent(newState);
  }, []);

  const canUndo = past.length > 0;
  const canRedo = future.length > 0;

  return {
    state: present,
    setState: pushState,
    setStateDirect: setPresentDirect,
    undo,
    redo,
    reset,
    canUndo,
    canRedo,
  };
}
