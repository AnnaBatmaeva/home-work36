declare function sumArray(numbers: number[]): number;
type User = {
    name: string;
    age: number;
    isActive?: boolean;
};
declare function createUser(nameOutput: string, ageOutput: number, isActiveOutput?: boolean): User;
declare enum OrderStatus {
    Pending = "Pending",
    Shipped = "Shipped",
    Delivered = "Delivered",
    Cancelled = "Cancelled"
}
declare function getOrderStatus(status: string): string | never;
export { sumArray, createUser, OrderStatus, getOrderStatus };
//# sourceMappingURL=main.d.ts.map