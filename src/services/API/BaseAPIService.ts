import axios from 'axios';

type ParamsType = {
  [key: string]: string | boolean | number | object;
};

export class BaseAPIService {
  protected httpGet(url: string) {
    return null;
  }
}
