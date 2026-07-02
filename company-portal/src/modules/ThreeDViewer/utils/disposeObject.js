export function disposeObject(object) {
  const materials = new Set();

  object.traverse((child) => {
    if (child.geometry) {
      child.geometry.dispose();
    }

    if (Array.isArray(child.material)) {
      child.material.forEach((material) => materials.add(material));
      return;
    }

    if (child.material) {
      materials.add(child.material);
    }
  });

  if (object.userData.materials) {
    object.userData.materials.forEach((material) => materials.add(material));
  }

  materials.forEach((material) => material.dispose());
}
