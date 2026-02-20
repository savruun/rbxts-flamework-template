import '../react-config'

import { Controller, OnStart } from '@flamework/core'

import React from '@rbxts/react'
import { createPortal, createRoot } from '@rbxts/react-roblox'

// Service imports
import { Players } from '@rbxts/services'


import App from '@shared/interface/components/App'

@Controller()
export class ReactController implements OnStart {
  private root = createRoot(new Instance('Folder'))

  public onStart() {
    this.root.render(createPortal(<App/>, Players.LocalPlayer.WaitForChild('PlayerGui')))  
  }
}