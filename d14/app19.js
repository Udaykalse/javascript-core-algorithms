function restEx(x, ...rest){
    console.log(typeof rest)
    return rest
}

console.log(restEx(10, 12, 13, 14, 15, 'Amey'))