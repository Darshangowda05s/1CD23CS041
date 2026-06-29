export async function log(stack,level,_package,message){
    const url="http://4.224.186.213/evaluation-service/logs";

    const payload={
        stack:stack,
        level:level,
        package:_package,
        message:message
    };

    try{
        const response= await fetch(url,{
            method:'POST',
            headers:{
                'content-type':'application/json'
            },
            body:JSON.stringify(payload)
        });
        if(!response.ok){
            console.log("error in response");
        }

    }catch(err){
        console.log(err.message);
    }

}
export function errlogmidware(err, req, res, next) {
    if (err instanceof TypeError || err.name === 'ValidationError') {
        Log("backend", "error", "handler", "received string, expected bool");
    } else {
        Log("backend", "error", "handler", err.message || "An unknown error");
    }
    next(err);
}


