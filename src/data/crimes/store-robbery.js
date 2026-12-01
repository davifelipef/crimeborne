export const STORE_ROBBERY = Object.freeze({
    id: "store-robbery",

    name: "crime.storeRobbery.name",
    description: "crime.storeRobbery.description",

    requirements: Object.freeze([
        Object.freeze({
            itemId: "pistol",
            quantity: 1
        })
    ]),

    duration: 30,

    reward: Object.freeze({
        money: 250
    })
});