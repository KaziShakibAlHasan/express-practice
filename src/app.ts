// const express = require('express');
import express, {
  type Application,
  type Request,
  type Response,
} from "express";
import { userRoute } from "./modules/users/users.route";
import { profileRoute } from "./modules/profile/profile.route";
import { authRouter } from "./modules/auth/auth.route";
import logger from "./middleware/logger";
const app: Application = express();
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(logger)




app.use('/api/v1/users', userRoute)
app.use('/api/v1/profile', profileRoute)

app.use("/api/v1/auth", authRouter)

export default app;