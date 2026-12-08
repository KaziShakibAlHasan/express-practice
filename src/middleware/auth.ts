import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config";
import { pool } from "../db";


const auth = (...roles: any) => {
    return async (req: Request, res: Response, next: NextFunction) => {
    // console.log(roles);
    const token = req.headers.authorization;
    // console.log("token",token);
    if(!token){
        res.status(400).json({
      success: false,
      message: "Unothorize user"
    })
    }
    const decoded = jwt.verify(token as string, config.connection_string) as JwtPayload;
    // console.log("decoded",decoded);

    const user = await pool.query(`
         SELECT * FROM users WHERE  email= $1
        `,[decoded.email]);
    if(user.rowCount === 0){
      res.status(400).json({
      success: false,
      message: "user not found!!"
    })
    }
    if(!user.rows[0].is_active){
        throw new Error('Access denied!')
    }
    if(roles.length && !roles.includes(user.rows[0].role)){
        res.status(400).json({
      success: false,
      message: "Unothorize user"
    })
    }


    req.user = decoded;
    next()
}
}
export default auth;
