import axios from 'axios';

const token = document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]')?.content;

const client = axios.create({
    headers: {
        'X-Requested-With': 'XMLHttpRequest',
        Accept: 'application/json',
        ...(token ? { 'X-CSRF-TOKEN': token } : {}),
    },
    withCredentials: true,
});

export default client;
