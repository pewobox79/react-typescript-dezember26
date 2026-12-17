export type ShoppingItemTypes = {
    id: string
    name: string
    amount: number
}

export type ShoppingListType = ShoppingItemTypes[]

export const shoppingItems:ShoppingListType = [
    {
        id: "2332-34543",
        name: "Banane",
        amount: 10
    }, 
    {
        id: "2332-36543",
        name: "Äpfel",
        amount: 7
    }, 
    {
        id: "2342-34543",
        name: "Kirschen",
        amount: 3
    }, 
    {
        id: "1332-34543",
        name: "Mandarinen",
        amount: 10
    }, 

]