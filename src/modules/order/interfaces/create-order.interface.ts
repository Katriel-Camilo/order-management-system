export default interface ICreateOrder {
  items: {
    itemId: number;
    quantity: number;
  }[];
  companyId: number;
  userId: number;
}
