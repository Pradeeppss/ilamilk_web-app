export type Customer = {
    id: number;
    name: string;
    house_name: string;
    identification: string;
    added_date: string;
    amount_unit: number;
    discount_per_unit: number;
    discount_per_day: number;
    status: ConsumerStatus;
    balance: number;
}

export enum ConsumerStatus {
    available = "available",
    unavailable = "unavailable"
}