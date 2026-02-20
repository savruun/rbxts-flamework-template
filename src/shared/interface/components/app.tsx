import { Atom } from '@rbxts/charm'
import React from '@rbxts/react'
import { useAtom } from '@rbxts/react-charm'
import { get_atom } from 'shared/data/Atoms'

const pageMap: Map<string, React.FC<unknown>> = new Map()
const PagesFolder = script.Parent!.Parent!.WaitForChild('Pages')

interface AppProps {
  pageAtom: Atom<string | undefined>
}

export default function App() {
  const uiPage = useAtom<string | undefined>(get_atom('ui_page'))

  return (
    <screengui key={'REACT_ROOT'} IgnoreGuiInset>
      {
       
      }
    </screengui>
  )
}
