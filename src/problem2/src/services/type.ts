export interface ResponseCurrency {
	data:       Datum[];
	status:     number;
	statusText: string;
	headers:    ResponseCurrencyHeaders;
	config:     Config;
	request:    Request;
}

export interface Config {
	transitional:      Transitional;
	adapter:           string[];
	transformRequest:  null[];
	transformResponse: null[];
	timeout:           number;
	xsrfCookieName:    string;
	xsrfHeaderName:    string;
	maxContentLength:  number;
	maxBodyLength:     number;
	env:               unknown;
	headers:           ConfigHeaders;
	method:            string;
	url:               string;
	allowAbsoluteUrls: boolean;
}

export interface ConfigHeaders {
	Accept: string;
}

export interface Transitional {
	silentJSONParsing:   boolean;
	forcedJSONParsing:   boolean;
	clarifyTimeoutError: boolean;
}

export interface Datum {
	currency: string;
	date:     Date;
	price:    number;
}

export interface ResponseCurrencyHeaders {
	"content-type":  string;
	"last-modified": string;
}

export type ExchangeRates = Record<string, Datum>;
