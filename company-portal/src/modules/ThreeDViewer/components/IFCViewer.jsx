import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

import { loadIfcModel } from "../services/ifcModelLoader";
import { disposeObject } from "../utils/disposeObject";
import { fitCameraToObject } from "../utils/fitCameraToObject";
import {
  AXES_SIZE,
  CAMERA_CONFIG,
  GRID_CONFIG,
} from "../utils/viewerConfig";
import Loading from "./Loading";

function IFCViewer({
  activeModel,
  fitRequest,
  fullscreenRequest,
  isWireframeEnabled,
  onViewerStateChange,
  resetRequest,
  viewerState,
}) {
  const containerRef = useRef(null);
  const activeModelRef = useRef(null);
  const cameraRef = useRef(null);
  const controlsRef = useRef(null);
  const wireframeRef = useRef(isWireframeEnabled);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) {
      return undefined;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x101828);

    const camera = new THREE.PerspectiveCamera(
      CAMERA_CONFIG.fieldOfView,
      container.clientWidth / container.clientHeight,
      CAMERA_CONFIG.near,
      CAMERA_CONFIG.far
    );

    camera.position.set(
      CAMERA_CONFIG.position.x,
      CAMERA_CONFIG.position.y,
      CAMERA_CONFIG.position.z
    );
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.58);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.15);
    directionalLight.position.set(6, 10, 8);
    scene.add(directionalLight);

    const gridHelper = new THREE.GridHelper(
      GRID_CONFIG.size,
      GRID_CONFIG.divisions,
      GRID_CONFIG.colorCenterLine,
      GRID_CONFIG.colorGrid
    );
    scene.add(gridHelper);

    const axesHelper = new THREE.AxesHelper(AXES_SIZE);
    scene.add(axesHelper);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableRotate = true;
    controls.enableZoom = true;
    controls.enablePan = true;
    controls.screenSpacePanning = true;
    controls.target.set(0, 1, 0);
    controls.update();
    controlsRef.current = controls;

    let isMounted = true;
    let ifcModel = null;
    let disposeIfcModel = null;

    if (activeModel?.url) {
      onViewerStateChange({
        state: "loading",
        message: `Loading ${activeModel.name}...`,
      });

      loadIfcModel(activeModel.url)
        .then((loadedModel) => {
          if (!isMounted) {
            disposeObject(loadedModel.group);
            loadedModel.disposeIfcModel();
            return;
          }

          ifcModel = loadedModel.group;
          activeModelRef.current = ifcModel;
          disposeIfcModel = loadedModel.disposeIfcModel;
          scene.add(ifcModel);
          applyWireframe(ifcModel, wireframeRef.current);

          const fitted = fitCameraToObject(camera, controls, ifcModel);

          onViewerStateChange({
            state: fitted ? "loaded" : "error",
            message: fitted
              ? `${activeModel.name} loaded`
              : "IFC model loaded, but no visible geometry was found.",
          });
        })
        .catch((error) => {
          if (!isMounted) {
            return;
          }

          onViewerStateChange({
            state: "error",
            message: error.message,
          });
        });
    }

    const resizeObserver = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    });

    resizeObserver.observe(container);

    let animationFrameId = 0;

    const renderScene = () => {
      controls.update();
      renderer.render(scene, camera);
      animationFrameId = window.requestAnimationFrame(renderScene);
    };

    renderScene();

    return () => {
      isMounted = false;
      window.cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      controls.dispose();

      if (ifcModel) {
        disposeObject(ifcModel);
        scene.remove(ifcModel);
        activeModelRef.current = null;
      }

      if (disposeIfcModel) {
        disposeIfcModel();
      }

      disposeObject(gridHelper);
      disposeObject(axesHelper);
      renderer.dispose();
      renderer.forceContextLoss();

      scene.remove(gridHelper);
      scene.remove(axesHelper);
      scene.remove(ambientLight);
      scene.remove(directionalLight);

      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }

      if (cameraRef.current === camera) {
        cameraRef.current = null;
      }

      if (controlsRef.current === controls) {
        controlsRef.current = null;
      }
    };
  }, [activeModel, onViewerStateChange]);

  useEffect(() => {
    if (!fitRequest || !activeModelRef.current || !cameraRef.current || !controlsRef.current) {
      return;
    }

    fitCameraToObject(
      cameraRef.current,
      controlsRef.current,
      activeModelRef.current
    );
  }, [fitRequest]);

  useEffect(() => {
    if (!resetRequest || !cameraRef.current || !controlsRef.current) {
      return;
    }

    const camera = cameraRef.current;
    const controls = controlsRef.current;

    camera.position.set(
      CAMERA_CONFIG.position.x,
      CAMERA_CONFIG.position.y,
      CAMERA_CONFIG.position.z
    );
    camera.near = CAMERA_CONFIG.near;
    camera.far = CAMERA_CONFIG.far;
    camera.updateProjectionMatrix();

    controls.target.set(0, 1, 0);
    controls.update();
  }, [resetRequest]);

  useEffect(() => {
    wireframeRef.current = isWireframeEnabled;

    if (!activeModelRef.current) {
      return;
    }

    applyWireframe(activeModelRef.current, isWireframeEnabled);
  }, [isWireframeEnabled]);

  useEffect(() => {
    if (!fullscreenRequest || !containerRef.current) {
      return;
    }

    if (document.fullscreenElement) {
      document.exitFullscreen();
      return;
    }

    containerRef.current.requestFullscreen();
  }, [fullscreenRequest]);

  return (
    <div
      ref={containerRef}
      className="ifc-viewer"
      aria-label="Interactive IFC BIM viewer canvas"
    >
      {viewerState.state === "loading" && (
        <Loading message={viewerState.message} />
      )}

      {viewerState.state === "error" && (
        <div className="viewer-error">
          {viewerState.message}
        </div>
      )}
    </div>
  );
}

function applyWireframe(object, isWireframeEnabled) {
  object.traverse((child) => {
    if (Array.isArray(child.material)) {
      child.material.forEach((material) => {
        material.wireframe = isWireframeEnabled;
        material.needsUpdate = true;
      });
      return;
    }

    if (child.material) {
      child.material.wireframe = isWireframeEnabled;
      child.material.needsUpdate = true;
    }
  });
}

export default IFCViewer;
