import { BaseComponent } from '@flamework/components'
import { OnStart } from '@flamework/core'

export abstract class BaseTool<T extends Tool = Tool> extends BaseComponent<{}, T> implements OnStart {
  public onStart() {
    this.instance.Equipped.Connect((mouse: Mouse) => this.onEquipped(mouse))
    this.instance.Activated.Connect(() => this.onUse())
    
    this.initialize()
  }

  public abstract initialize(): void;
  public abstract onEquipped(mouse: Mouse): void;
  public abstract onUse(): void;
}
