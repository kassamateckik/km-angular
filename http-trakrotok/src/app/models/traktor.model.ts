export interface Traktor {
    id : number;
    vin : string;
    model : string;
    purchase_date : Date;
}

export interface TraktorPayload {
    vin : string;
    model : string;
    purchase_date : Date;
}