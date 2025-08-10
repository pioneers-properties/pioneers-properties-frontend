import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';

export default function Model() {


    const ModelPropertyItem = (scene) => {
        const gltfLoader = new GLTFLoader();
        gltfLoader.load('./flower_vase/scene.gltf', (model) => {
            console.log('Modelo cargado');
            scene.add(model.scene);
        }, (progreess) => {
            progreess.stopPropagation();
        }, (err) => {
            console.log('Error al cargar el modelo');
        });
    }

    return { ModelPropertyItem }

}