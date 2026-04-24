async function appel(city){
    const req = await fetch('./job02.json')
    const json = await req.json()
    console.log(json.city);
    return json.city;
}
appel();