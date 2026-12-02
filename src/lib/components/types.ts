export const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;



export type Day = {
    disabled: boolean;
    date: number;
    month: number;
    year: number;
    day: typeof DAYS[number];
    isToday: boolean;
    key: string
}