import axios, {
  type Axios,
  type AxiosError,
  type AxiosHeaders,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
  type RawAxiosRequestHeaders,
} from "axios";

interface ConfigOption {
  baseURL?: string;
  prefix?: string;
  headers?: RawAxiosRequestHeaders | AxiosHeaders;
}

export abstract class AbstractApiClient {
  baseURL: string;
  headers: RawAxiosRequestHeaders | AxiosHeaders;
  client: Axios;

  constructor({ baseURL, prefix, headers }: ConfigOption) {
    this.client = this.init();
    this.baseURL = new URL(
      prefix ?? "",
      baseURL ?? import.meta.env.BASE_URL,
    ).toString();
    this.headers = {
      ...headers,
    };
  }

  init() {
    const instance = axios.create({
      baseURL: this.baseURL,
      headers: this.headers,
    });

    const requestInterceptor = (config: InternalAxiosRequestConfig) => ({
      ...config,
      url: new URL(config.url ?? "", this.baseURL).toString(),
    });

    instance.interceptors.request.use(requestInterceptor);
    instance.interceptors.response.use(
      (response: AxiosResponse) => {
        return response;
      },
      async (error: AxiosError) => {
        return Promise.reject(error);
      },
    );

    return instance;
  }

  async get(url: string, config?: AxiosRequestConfig) {
    try {
      const response = await this.client.get(url, config);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  }

  async post(
    url: string,
    data: Record<string, any>,
    config?: AxiosRequestConfig,
  ) {
    try {
      const response = await this.client.post(url, data, config);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  }

  async put(
    url: string,
    data?: Record<string, any>,
    config?: AxiosRequestConfig,
  ) {
    try {
      const response = await this.client.put(url, data, config);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  }

  async patch(
    url: string,
    data?: Record<string, any>,
    config?: AxiosRequestConfig,
  ) {
    try {
      const response = await this.client.patch(url, data, config);
      return response.data;
    } catch (error) {
      return Promise.reject(error);
    }
  }
}
