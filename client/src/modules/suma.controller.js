const SumaController = {};
const ENV = import.meta.env;

SumaController.doSuma = async nums=>{
 return await fetch (ENV.VITE_API_URL,{
    method: 'POST',
    headers: {
        'Accept': 'application/json',

        'Content-Type': 'application/json'
    },
    body: JSON.stringify(nums)
 }).then(response => response.json())
 .then(({data})=>{
    return data;
 }).catch(console.log);        
}

export default SumaController;