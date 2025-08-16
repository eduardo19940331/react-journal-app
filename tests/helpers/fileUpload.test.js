import { fileUpload } from '../../src/helpers/fileUpload';
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
    cloud_name: 'dfdrrgiah',
    api_key: '497839317819788',
    api_secret: 'FlGgHexIwidOw10y9JL85cTIAQM',
    secure: true
});

describe('Pruebas en fileUpload', () => {
    test('debe de subir el archivo correctamente cloudinary', async () => {

        const imageUrl = 'https://media.sproutsocial.com/uploads/2017/02/10x-featured-social-media-image-size.png';
        const resp = await fetch(imageUrl);
        const blob = await resp.blob();
        const file = new File([blob], 'foto.jpg');
        const url = await fileUpload(file);

        expect( typeof url ).toBe('string');

        // ELIMINA EL ARCHIVO PROBADO EN CLOUDINARY
        const segments = url.split('/');
        const imageId = segments[segments.length - 1].replace('.png','');
        
        await cloudinary.api.delete_resources([imageId]);
    });

    test('Debe de retornar null al cargar una imagen vacia', async() => {
        const file = new File([], 'foto.jpg');
        const url = await fileUpload(file);

        expect( url ).toBe(null);
    });
})
