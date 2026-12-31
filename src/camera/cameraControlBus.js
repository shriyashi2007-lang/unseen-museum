const controllers = new Map()

export const cameraControlBus = {
  register(id, camera) {
    const existing = controllers.get(id)
    if (existing?.camera === camera) return () => {}
    controllers.set(id, { camera, owner: 'navigation', previousOwner: null, saved: null, command: null })
    return () => { if (controllers.get(id)?.camera === camera) controllers.delete(id) }
  },
  owner(id) { return controllers.get(id)?.owner || 'navigation' },
  acquire(id, owner) {
    const controller = controllers.get(id)
    if (!controller) return false
    if (owner === 'cinematic') {
      if (controller.owner === 'cinematic') return true
      controller.previousOwner = controller.owner
      controller.owner = owner
      return true
    }
    if (controller.owner !== 'navigation' && controller.owner !== owner) return false
    controller.owner = owner
    return true
  },
  release(id, owner = 'cinematic') {
    const controller = controllers.get(id)
    if (!controller || controller.owner !== owner) return false
    controller.owner = controller.previousOwner || 'navigation'
    controller.previousOwner = null
    controller.command = null
    return true
  },
  canWrite(id, owner) { return controllers.get(id)?.owner === owner },
  save(id) { const controller = controllers.get(id); if (!controller) return false; controller.saved = { position: controller.camera.position.clone(), quaternion: controller.camera.quaternion.clone(), zoom: controller.camera.zoom }; return true },
  restore(id) { const controller = controllers.get(id); if (!controller?.saved) return false; controller.camera.position.copy(controller.saved.position); controller.camera.quaternion.copy(controller.saved.quaternion); if (controller.saved.zoom !== undefined) controller.camera.zoom = controller.saved.zoom; controller.camera.updateProjectionMatrix(); controller.command = null; return true },
  command(id, position, target, duration = 1.2) { const controller = controllers.get(id); if (!controller || controller.owner !== 'cinematic') return false; controller.command = { from: controller.camera.position.clone(), position: position.clone(), target: target.clone(), started: performance.now(), duration: duration * 1000, pausedAt: null, pausedElapsed: 0 }; return true },
  pause(id) { const command = controllers.get(id)?.command; if (command && command.pausedAt === null) command.pausedAt = performance.now(); },
  resume(id) { const command = controllers.get(id)?.command; if (command?.pausedAt !== null) { command.pausedElapsed += performance.now() - command.pausedAt; command.pausedAt = null } },
  update(id) { const controller = controllers.get(id); const command = controller?.command; if (!command || controller.owner !== 'cinematic' || command.pausedAt !== null) return false; const amount = Math.min(1, (performance.now() - command.started - command.pausedElapsed) / command.duration); const eased = 1 - Math.pow(1 - amount, 3); controller.camera.position.lerpVectors(command.from, command.position, eased); controller.camera.lookAt(command.target); if (amount >= 1) controller.command = null; return true },
}
