// подключаем three.js, загрузчик моделей и управление камерой мышью
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

function disposeModel(model) {
    // обходим детали модели и освобождаем геометрию, текстуры и материалы
    model.traverse((part) => {
        part.geometry?.dispose();

        const materials = Array.isArray(part.material) ? part.material : [part.material];
        for (const material of materials.filter(Boolean)) {
            for (const value of Object.values(material)) {
                if (value?.isTexture) {
                    value.dispose();
                }
            }
            material.dispose();
        }
    });
}

export async function showCharacterModel(container) {
    // берём путь из data-model-src в карточке и загружаем файл .glb
    const modelUrl = new URL(container.dataset.modelSrc, container.baseURI);
    const { scene: model } = await new GLTFLoader().loadAsync(modelUrl.href);

    // если пользователь ушел со страницы во время загрузки, освобождаем модель сразу
    if (!container.isConnected) {
        disposeModel(model);
        return null;
    }

    // создаем сцену и розовый фон под цвет карточки
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#fff0f5");

    // угол обзора 35 градусов, ставим камеру чуть выше и правее модели
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
    camera.position.set(0.45, 0.95, 3.2);

    // добавляем мягкий общий свет и направленный свет сверху и спереди
    scene.add(new THREE.HemisphereLight(0xfff8f6, 0xb48ba0, 1.45));
    const light = new THREE.DirectionalLight(0xffffff, 1.75);
    light.position.set(3, 5, 4);
    scene.add(light);

    // по границам модели вычисляем её центр и размер, затем центрируем её и подгоняем под кадр
    const bounds = new THREE.Box3().setFromObject(model);
    const sphere = bounds.getBoundingSphere(new THREE.Sphere());
    const centeredModel = new THREE.Group();
    model.position.sub(sphere.center);
    centeredModel.add(model);
    centeredModel.scale.setScalar(1 / (sphere.radius || 1));
    scene.add(centeredModel);

    // создаём webgl-просмотрщик со сглаживанием, который рисует сцену в canvas
    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({ antialias: true });
    } catch (error) {
        disposeModel(model);
        throw error;
    }
    // ограничиваем плотность пикселей, чтобы снизить нагрузку на экранах высокого разрешения
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.domElement.setAttribute("aria-labelledby", "character-model-caption");

    // разрешаем вращать камеру и менять расстояние в пределах от 2 до 8 единиц сцены
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.minDistance = 2;
    controls.maxDistance = 8;
    controls.update();

    const render = () => renderer.render(scene, camera);
    // при изменении размера блока подгоняем canvas и обновляем пропорции камеры
    const resize = () => {
        const width = container.clientWidth;
        const height = container.clientHeight;
        if (!width || !height) return;

        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        render();
    };

    // рисуем первый кадр, вставляем canvas и перерисовываем сцену при движении камеры
    resize();
    container.replaceChildren(renderer.domElement);
    controls.addEventListener("change", render);

    const observer = new ResizeObserver(resize);
    observer.observe(container);

    // при возврате в каталог отключаем обработчики и освобождаем ресурсы просмотра
    return () => {
        observer.disconnect();
        controls.removeEventListener("change", render);
        controls.dispose();
        disposeModel(model);
        renderer.dispose();
        renderer.domElement.remove();
    };
}
