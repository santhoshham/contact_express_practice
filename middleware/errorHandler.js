const {statusCode} = require('../statusCode')


const errorHandler = (err, req, res, next) =>{
 const status = res.statusCode ? res.statusCode : 500 ;
  switch (status) {
    case statusCode.Invalid_DATA:
         res.json({
    tittle : 'INVALID DATA',
    message : err.message,
    stack : err.stack
 });
        break;
        case statusCode.Unauthorized:
         res.json({
    tittle : 'UNAUTHORIZED',
    message : err.message,
    stack : err.stack
 });
        break;
    case statusCode.Forbidden:
         res.json({
    tittle : 'FORBIDDEN',
    message : err.message,
    stack : err.stack
 });
        break;
        case statusCode.Not_Found:
         res.json({
    tittle : 'NOT FOUND',
    message : err.message,
    stack : err.stack
 });
        break;
        case statusCode.Internal_Server_Error:
         res.json({
    tittle : 'INTERNAL SERVER ERROR',
    message : err.message,
    stack : err.stack
 });
        break;
  
    default:
        console.log("No Error All Good !");
        break;
  }
}
 module .exports = errorHandler;