'use client';
import { useAtomValue } from 'jotai';
import { atomWithStorage } from 'jotai/utils';

export const userTokenAtom = atomWithStorage<any>('userToken', null);
export const userDataAtom = atomWithStorage<any>('userData', null);

export default function Provider({ children }: any) {
    return <div className="main">{children}</div>;
}