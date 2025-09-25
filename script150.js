import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
  vus: 150,            // usuarios virtuales
  duration: '2m',      // tiempo de la prueba
};

export default function () {
  // Endpoint para listar productos
  http.get('https://fakestoreapi.com/products');

  // Endpoint para agregar un producto (POST)
  const payload = JSON.stringify({
    title: "Producto K6",
    price: 99.99,
    description: "Producto creado en prueba de carga",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/19/Macbook_pro_2021.png",
    category: "electronics"
  });

  const params = {
    headers: { 'Content-Type': 'application/json' },
  };

  http.post('https://fakestoreapi.com/products', payload, params);

  sleep(1); // cada usuario espera 1 segundo antes de repetir
}
