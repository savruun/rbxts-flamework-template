import { Players, RunService } from '@rbxts/services'
import Object from '@rbxts/object-utils'

const player = Players.LocalPlayer

export const animationSets = [] as Array<AnimationSet<Record<string, string>>>

export class AnimationSet<T extends Record<string, string>> {
  private animations = {} as Record<keyof T, AnimationTrack>

  constructor(animations: T, reloadAnimationsOnDeath: boolean = true) {
    animationSets.push(this)

    if (RunService.IsClient()) {
      const animator = player.Character?.FindFirstChild('Humanoid')?.FindFirstChild('Animator') as Animator | undefined
      
      if (animator !== undefined) {
        this.loadAnimations(animator, animations)
      }

      if (reloadAnimationsOnDeath) {
        player.CharacterAdded.Connect(character => {
          this.loadAnimations(character.WaitForChild('Humanoid').WaitForChild('Animator') as Animator, animations)
        })
      }
    }
  }

  public play(animationName: keyof T, fadeTime?: number, weight?: number, speed?: number) {
    const animation = this.animations[animationName]
    animation.Play(fadeTime, weight, speed)
  }

  public stop(animationName: keyof T, fadeTime?: number) {
    const animation = this.animations[animationName]
    animation.Stop(fadeTime)
  }

  public stopAll(fadeTime?: number) {
    for (const animation of Object.values(this.animations) as AnimationTrack[]) {
      animation.Stop(fadeTime)
    }
  }
  
  public destroy() {
    animationSets.filter(val => val === this)
    table.clear(this.animations)
  }

  private loadAnimations(animator: Animator, animations: T) {
    print(animations)

    for (const [animationName, animationId] of pairs(animations)) {
      let animation = new Instance('Animation')
      animation.AnimationId = `rbxassetid://${animationId}`

      this.animations[animationName as keyof T] = animator.LoadAnimation(animation)
      animation.Destroy()
    }
  }
}
