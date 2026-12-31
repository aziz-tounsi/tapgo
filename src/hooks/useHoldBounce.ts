import { useCallback, useEffect, useRef, useState } from 'react';

export function useHoldBounce() {
  const [isPressed, setIsPressed] = useState(false);
  const [isHolding, setIsHolding] = useState(false);
  const [isRebounding, setIsRebounding] = useState(false);
  const holdTimerRef = useRef<number | null>(null);
  const reboundTimerRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (reboundTimerRef.current !== null) {
      window.clearTimeout(reboundTimerRef.current);
      reboundTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return clearTimers;
  }, [clearTimers]);

  const onPointerDown = useCallback(() => {
    clearTimers();
    setIsRebounding(false);
    setIsPressed(true);
    holdTimerRef.current = window.setTimeout(() => {
      setIsHolding(true);
    }, 180);
  }, [clearTimers]);

  const release = useCallback(
    (triggerRebound: boolean) => {
      if (holdTimerRef.current !== null) {
        window.clearTimeout(holdTimerRef.current);
        holdTimerRef.current = null;
      }
      setIsPressed((prevPressed) => {
        if (prevPressed && triggerRebound) {
          setIsRebounding(true);
          if (reboundTimerRef.current !== null) {
            window.clearTimeout(reboundTimerRef.current);
          }
          reboundTimerRef.current = window.setTimeout(() => {
            setIsRebounding(false);
          }, 560);
        }
        return false;
      });
      setIsHolding(false);
    },
    []
  );

  const bounceProps = {
    onPointerDown,
    onPointerUp: () => release(true),
    onPointerCancel: () => release(false),
    onPointerLeave: () => release(false),
  };

  const bounceClass = [
    isPressed ? 'is-pressed' : '',
    isHolding ? 'is-holding' : '',
    isRebounding ? 'is-rebounding' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return { bounceProps, bounceClass, isPressed, isHolding, isRebounding };
}
