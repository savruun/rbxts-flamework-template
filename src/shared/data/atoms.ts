import { Atom, atom } from '@rbxts/charm'

export function get_atom<K extends keyof typeof atoms>(atom_name: K): (typeof atoms)[K] {
  return Atoms[atomName]
}

export const atoms = {
  ui_page: atom<string | undefined>(undefined),
}
