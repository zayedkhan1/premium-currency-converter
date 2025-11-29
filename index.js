import Freecurrencyapi from '@everapi/freecurrencyapi-js';

const freecurrencyapi = new Freecurrencyapi('fca_live_cZDSgFIkleNMYblGOE0ySPRaSmk9PV5jK3jiQxvC');
 export async function ConvertCurrency(fromCurrency,toCurrency,units){
 const res=await freecurrencyapi.latest({
        base_currency:fromCurrency ,
        currencies: toCurrency,
    })
    const multiplayer=res.data[toCurrency]
    console.log(multiplayer)
}

ConvertCurrency("INR","USD",5000)