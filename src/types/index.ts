import React from 'react';

export type TUseStateSetStateAction<T> = React.Dispatch<React.SetStateAction<T>>;

export type TUseState<T> = [T, TUseStateSetStateAction<T>];


export type TUseRef<T> = React.MutableRefObject<T>;

export type TUseEffect = React.EffectCallback;

export type TUseContext<T> = () => T;

export type TUseMemo<T> = (factory: () => T, deps: React.DependencyList | undefined) => T;

export type TUseCallback<T> = (callback: T, deps: React.DependencyList | undefined) => T;

export type TUseReducer<T, A> = React.Reducer<T, A>;


// by Matt Pocock https://www.youtube.com/watch?v=2lCCKiWGlC0
export type TPrettify<T> = {
  [K in keyof T]: T[K];
} & {};



