import * as config from './config.js';

// 1 - Consultar CEP
export const getCEP = async (cep) => {
    const url = `${config.url_api()}/cep/v1/${cep}`;
    const options = {
        method: 'GET',
        headers: { accept: 'application/json' }
    };
    try {
        const response = await fetch(url, options);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error('Erro ao buscar CEP:', error);
        throw error;
    }
};

// 2 - Consultar CNPJ
export const getCNPJ = async (cnpj) => {
    const url = `${config.url_api()}/cnpj/v1/${cnpj}`;
    const options = {
        method: 'GET',
        headers: { accept: 'application/json' }
    };
    try {
        const response = await fetch(url, options);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error('Erro ao buscar CNPJ:', error);
        throw error;
    }
};

// 3 - Consultar Banco
export const getBanco = async (codigo) => {
    const url = `${config.url_api()}/bank/v1/${codigo}`;
    const options = {
        method: 'GET',
        headers: { accept: 'application/json' }
    };
    try {
        const response = await fetch(url, options);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error('Erro ao buscar Banco:', error);
        throw error;
    }
};

// 4 - Consultar Município IBGE
export const getMunicipioIBGE = async (codigo) => {
    const url = `${config.url_api()}/ibge/municipios/v1/${codigo}`;
    const options = {
        method: 'GET',
        headers: { accept: 'application/json' }
    };
    try {
        const response = await fetch(url, options);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error('Erro ao buscar Município IBGE:', error);
        throw error;
    }
};
