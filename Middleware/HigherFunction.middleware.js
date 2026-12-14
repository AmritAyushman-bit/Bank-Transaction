const HigherFunc=(resolvation)=>{
     return (req,res,next)=>{
      Promise.resolve(resolvation(req,res,next))
      .catch((err)=>next(err));
     }
}

export default HigherFunc;