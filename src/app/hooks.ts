import type { ActionCreatorWithPayload } from "@reduxjs/toolkit";
import { useCallback, useEffect, useState } from "react";
import type { MutableRefObject } from "react";
import {
  useDispatch,
  useSelector,
  type TypedUseSelectorHook,
} from "react-redux";
import type { AppDispatch, RootState } from "./store";

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export const useComponentVisible = (
  initialState: boolean,
  ref: MutableRefObject<HTMLDivElement | null>,
  methodRef: () => void,
  dispatch: AppDispatch,
  setSidebarOpenedValue: ActionCreatorWithPayload<boolean, string>,
) => {
  const [isComponentVisible, setIsComponentVisible] = useState(initialState);

  const handleClickOutside = useCallback(
    (event: MouseEvent) => {
      if (
        isComponentVisible &&
        ref.current &&
        event.target instanceof Node &&
        !ref.current.contains(event.target)
      ) {
        setIsComponentVisible(false);
        methodRef();
        dispatch(setSidebarOpenedValue(false));
      }
    },
    [dispatch, isComponentVisible, methodRef, ref, setSidebarOpenedValue],
  );

  useEffect(() => {
    document.addEventListener("click", handleClickOutside, true);
    return () =>
      document.removeEventListener("click", handleClickOutside, true);
  }, [handleClickOutside]);

  return { ref, isComponentVisible, setIsComponentVisible };
};
