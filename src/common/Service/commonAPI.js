import axios from "axios";

const commonAPI= async(httpRequest,url,reqBody,reqHeader)=>{
    const reConfig={
        method: httpRequest,
        url,
        data:reqBody,
        headers:reqHeader
    }
    return await axios(reConfig).then(res=>{
        return res
    }).catch(error=>{
        return error
    })
}

export default commonAPI