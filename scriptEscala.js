import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
  stages: [
    { duration: '30s', target: 100 },
    { duration: '30s', target: 250 },
    { duration: '30s', target: 400 },
    { duration: '30s', target: 550 },
    { duration: '30s', target: 700 },
    { duration: '30s', target: 850 },
    { duration: '30s', target: 1000 },
  ],
};

export default function () {
  let res1 = http.get('https://fakestoreapi.com/products');
  check(res1, { 'GET productos status 200': (r) => r.status === 200 });

  let payload = JSON.stringify({
    title: 'Producto escalado',
    price: 25,
    description: 'Prueba de carga con escala',
    image: 'https://i.pravatar.cc',
    category: 'electronics',
  });

  let headers = { 'Content-Type': 'application/json' };
  let res2 = http.post('https://fakestoreapi.com/products', payload, { headers });
  check(res2, { 'POST producto status 200': (r) => r.status === 200 });

  sleep(1);
}
