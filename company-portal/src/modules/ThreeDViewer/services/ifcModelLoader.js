import * as THREE from "three";
import { IfcAPI } from "web-ifc";
import webIfcWasmUrl from "web-ifc/web-ifc.wasm?url";

function createGeometry(ifcApi, modelID, geometryExpressID) {
  const ifcGeometry = ifcApi.GetGeometry(modelID, geometryExpressID);
  const vertexData = ifcApi.GetVertexArray(
    ifcGeometry.GetVertexData(),
    ifcGeometry.GetVertexDataSize()
  );
  const indexData = ifcApi.GetIndexArray(
    ifcGeometry.GetIndexData(),
    ifcGeometry.GetIndexDataSize()
  );

  const positions = [];
  const normals = [];

  for (let index = 0; index < vertexData.length; index += 6) {
    positions.push(vertexData[index], vertexData[index + 1], vertexData[index + 2]);
    normals.push(vertexData[index + 3], vertexData[index + 4], vertexData[index + 5]);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );
  geometry.setAttribute(
    "normal",
    new THREE.Float32BufferAttribute(normals, 3)
  );
  geometry.setIndex(Array.from(indexData));
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();

  ifcGeometry.delete();

  return geometry;
}

function getMaterial(materials, color) {
  const alpha = color.w ?? 1;
  const key = `${color.x}-${color.y}-${color.z}-${alpha}`;

  if (!materials.has(key)) {
    materials.set(
      key,
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(color.x, color.y, color.z),
        metalness: 0.05,
        roughness: 0.82,
        side: THREE.DoubleSide,
        transparent: alpha < 1,
        opacity: alpha,
      })
    );
  }

  return materials.get(key);
}

function createMeshGroup(ifcApi, modelID) {
  const group = new THREE.Group();
  const materials = new Map();
  const flatMeshes = ifcApi.LoadAllGeometry(modelID);

  for (let meshIndex = 0; meshIndex < flatMeshes.size(); meshIndex += 1) {
    const flatMesh = flatMeshes.get(meshIndex);

    for (let geometryIndex = 0; geometryIndex < flatMesh.geometries.size(); geometryIndex += 1) {
      const placedGeometry = flatMesh.geometries.get(geometryIndex);
      const geometry = createGeometry(
        ifcApi,
        modelID,
        placedGeometry.geometryExpressID
      );
      const material = getMaterial(materials, placedGeometry.color);
      const mesh = new THREE.Mesh(geometry, material);
      const matrix = new THREE.Matrix4();

      matrix.fromArray(placedGeometry.flatTransformation);
      mesh.applyMatrix4(matrix);
      mesh.userData.expressID = flatMesh.expressID;
      group.add(mesh);
    }

    flatMesh.delete();
  }

  group.userData.materials = Array.from(materials.values());

  return group;
}

export async function loadIfcModel(modelUrl) {
  const response = await fetch(modelUrl);

  if (!response.ok) {
    throw new Error(`Unable to load IFC model from ${modelUrl}.`);
  }

  const ifcBuffer = await response.arrayBuffer();
  const fileHeader = new TextDecoder()
    .decode(ifcBuffer.slice(0, 128))
    .trimStart();

  if (!fileHeader.startsWith("ISO-10303-21")) {
    throw new Error(`${modelUrl} is missing or is not a valid IFC file.`);
  }

  const ifcApi = new IfcAPI();

  await ifcApi.Init(() => webIfcWasmUrl, true);

  const modelID = ifcApi.OpenModel(new Uint8Array(ifcBuffer), {
    COORDINATE_TO_ORIGIN: true,
  });

  try {
    const group = createMeshGroup(ifcApi, modelID);

    return {
      group,
      disposeIfcModel: () => {
        if (ifcApi.IsModelOpen(modelID)) {
          ifcApi.CloseModel(modelID);
        }
      },
    };
  } catch (error) {
    if (ifcApi.IsModelOpen(modelID)) {
      ifcApi.CloseModel(modelID);
    }

    throw error;
  }
}
