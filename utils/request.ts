// 加上大括号里的类型导入
import axios, { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse } from 'axios';

const request: AxiosInstance = axios.create({
    baseURL: import.meta.env.VITE_APP_BASE_API || '/api', // 替换为您的后端实际地址
    timeout: 10000,
});

// 请求拦截器
request.interceptors.request.use(
    (config: InternalAxiosRequestConfig<any>) => {
        // 从 localStorage 获取 Sa-Token
        const token = localStorage.getItem('sa-token');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }

        // 设备指纹
        const deviceId = localStorage.getItem('device_id') || crypto.randomUUID();
        localStorage.setItem('device_id', deviceId);
        config.headers['Device-Fingerprint'] = deviceId;

        return config;
    },
    (error: any) => Promise.reject(error)
);

// 响应拦截器
request.interceptors.response.use(
    (response: AxiosResponse<any, any>) => {
        const res = response.data;
        // RuoYi-Vue-Plus 默认成功 code 为 200
        if (res.code !== 200) {
            console.error('API Error:', res.msg);
            return Promise.reject(new Error(res.msg || 'Error'));
        }
        return res;
    },
    (error: any) => Promise.reject(error)
);

export default request;